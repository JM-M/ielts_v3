import { db } from "@/db";
import { question as newQuestion } from "@/db/schema/test";
import { ComponentName, QuestionType } from "@/modules/test/types";
import fs from "fs";
import { JSDOM } from "jsdom";
import path from "path";

// Helper function to load data from JSON files
const loadJsonData = (filename: string) => {
  const filePath = path.join(__dirname, "old-db/data", filename);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent);
};

// Type mapping from old question types to new question types
const mapQuestionType = (oldType: string): QuestionType => {
  const typeMapping: Record<string, QuestionType> = {
    single_choice: "single_mcq",
    multiple_choice: "multiple_mcq",
    notes_completion: "completion",
    summary_completion: "completion",
    table_completion: "completion",
    match_text: "matching",
    label_image: "diagram",
    writing_task_1: "academic_writing_1",
    writing_task_2: "academic_writing_2",
    true_false: "true_false",
    yes_no: "yes_no",
  };

  const mappedType = typeMapping[oldType];
  if (!mappedType) {
    console.warn(
      `⚠️ Unknown question type: ${oldType}, defaulting to completion`,
    );
    return "completion";
  }

  return mappedType;
};

// Server-side HTML to JSONContent conversion (Node.js compatible)
const htmlToJsonContentServer = (html: string): any => {
  if (!html || html.trim() === "") {
    return {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [],
        },
      ],
    };
  }

  // Create a JSDOM instance to parse HTML
  const dom = new JSDOM(html);
  const document = dom.window.document;

  // Convert DOM nodes to JSONContent
  const convertNode = (node: any): any | null => {
    if (node.nodeType === 3) {
      // TEXT_NODE
      const text = node.textContent?.trim();
      return text ? { type: "text", text } : null;
    }

    if (node.nodeType === 1) {
      // ELEMENT_NODE
      const element = node;
      const tagName = element.tagName.toLowerCase();

      // Convert child nodes
      const children: any[] = [];
      for (const child of Array.from(element.childNodes)) {
        const converted = convertNode(child);
        if (converted) {
          children.push(converted);
        }
      }

      // Handle different HTML tags
      switch (tagName) {
        case "p":
          return {
            type: "paragraph",
            content: children,
          };
        case "h1":
          return {
            type: "heading",
            attrs: { level: 1 },
            content: children,
          };
        case "h2":
          return {
            type: "heading",
            attrs: { level: 2 },
            content: children,
          };
        case "h3":
          return {
            type: "heading",
            attrs: { level: 3 },
            content: children,
          };
        case "h4":
          return {
            type: "heading",
            attrs: { level: 4 },
            content: children,
          };
        case "h5":
          return {
            type: "heading",
            attrs: { level: 5 },
            content: children,
          };
        case "h6":
          return {
            type: "heading",
            attrs: { level: 6 },
            content: children,
          };
        case "ul":
          return {
            type: "bulletList",
            content: children,
          };
        case "ol":
          return {
            type: "orderedList",
            content: children,
          };
        case "li":
          return {
            type: "listItem",
            content: children,
          };
        case "blockquote":
          return {
            type: "blockquote",
            content: children,
          };
        case "br":
          return {
            type: "hardBreak",
          };
        case "strong":
        case "b":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "bold" }],
          };
        case "em":
        case "i":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "italic" }],
          };
        case "u":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "underline" }],
          };
        case "s":
        case "strike":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "strike" }],
          };
        case "code":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "code" }],
          };
        case "mark":
        case "highlight":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "highlight" }],
          };
        case "div":
        case "span":
          // Check for special plugin attributes
          if (
            element.hasAttribute("data-editable-blank") &&
            element.getAttribute("data-editable-blank") === "true"
          ) {
            return {
              type: "blank",
            };
          }
          if (
            element.hasAttribute("data-selectable-dropdown") &&
            element.getAttribute("data-selectable-dropdown") === "true"
          ) {
            return {
              type: "select",
              attrs: {
                options: [], // Default empty options, can be populated if needed
              },
            };
          }
          // For regular div and span, just return the children without wrapping
          return children.length === 1
            ? children[0]
            : { type: "paragraph", content: children };
        default:
          // Check for special plugin attributes on any element
          if (
            element.hasAttribute("data-editable-blank") &&
            element.getAttribute("data-editable-blank") === "true"
          ) {
            return {
              type: "blank",
            };
          }
          if (
            element.hasAttribute("data-selectable-dropdown") &&
            element.getAttribute("data-selectable-dropdown") === "true"
          ) {
            return {
              type: "select",
              attrs: {
                options: [], // Default empty options, can be populated if needed
              },
            };
          }
          // For unknown tags, just return the text content
          return children.length > 0 ? children[0] : null;
      }
    }

    return null;
  };

  // Convert all child nodes
  const content: any[] = [];
  for (const child of Array.from(document.body.childNodes)) {
    const converted = convertNode(child);
    if (converted) {
      content.push(converted);
    }
  }

  // If no content was generated, create an empty paragraph
  if (content.length === 0) {
    content.push({
      type: "paragraph",
      content: [],
    });
  }

  return {
    type: "doc",
    content,
  };
};

// Transform content from HTML to JSONContent
const transformContent = (htmlContent: string): string => {
  try {
    const jsonContent = htmlToJsonContentServer(htmlContent);
    return JSON.stringify(jsonContent);
  } catch (error) {
    console.warn(`⚠️ Error converting HTML content, using fallback: ${error}`);
    // Fallback to simple text content
    return JSON.stringify({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: htmlContent.replace(/<[^>]*>/g, ""), // Strip HTML tags
            },
          ],
        },
      ],
    });
  }
};

// Transform old question record to new question record
const transformQuestion = (oldQuestion: any) => {
  return {
    id: oldQuestion.id,
    testId: oldQuestion.test_id,
    groupId: oldQuestion.question_group_id,
    component: oldQuestion.component as ComponentName,
    contentJSONString: transformContent(oldQuestion.content),
    options: oldQuestion.options || [],
    start: oldQuestion.range?.[0] || oldQuestion.index || 1,
    end: oldQuestion.range?.[1] || oldQuestion.index || 1,
    audioUrl: oldQuestion.audio_url || null,
    createdAt: new Date(oldQuestion.created_at),
    updatedAt: new Date(oldQuestion.updated_at),
  };
};

// Main migration function
export async function migrateQuestions() {
  console.log("🌱 Starting questions table migration...");

  try {
    // Read questions data from exported JSON file
    console.log("📂 Reading questions from exported JSON file...");
    const oldQuestionsData = loadJsonData("questions.json");
    console.log(`📊 Found ${oldQuestionsData.length} questions to migrate`);

    if (oldQuestionsData.length === 0) {
      console.log(
        "ℹ️ No questions found in exported data. Migration complete.",
      );
      return;
    }

    // Filter out questions with missing required fields
    console.log("🔄 Filtering and transforming question records...");
    const validQuestions = oldQuestionsData.filter((oldQuestion: any) => {
      if (!oldQuestion.test_id) {
        console.warn(
          `⚠️ Skipping question ${oldQuestion.id} - missing test_id`,
        );
        return false;
      }
      if (!oldQuestion.question_group_id) {
        console.warn(
          `⚠️ Skipping question ${oldQuestion.id} - missing question_group_id`,
        );
        return false;
      }
      if (!oldQuestion.content) {
        console.warn(
          `⚠️ Skipping question ${oldQuestion.id} - missing content`,
        );
        return false;
      }
      return true;
    });

    console.log(
      `📊 Filtered to ${validQuestions.length} valid questions (${oldQuestionsData.length - validQuestions.length} skipped due to missing required fields)`,
    );

    // Transform each question record
    const transformedQuestions = validQuestions.map((oldQuestion: any) => {
      return transformQuestion(oldQuestion);
    });

    // Log migration info
    console.log(
      `ℹ️ All ${transformedQuestions.length} questions will be migrated`,
    );

    // Upsert into new database
    console.log("📝 Upserting questions into new database...");

    // Upsert in batches to avoid potential memory issues
    const batchSize = 100;
    let upsertedCount = 0;

    for (let i = 0; i < transformedQuestions.length; i += batchSize) {
      const batch = transformedQuestions.slice(i, i + batchSize);

      try {
        // Use onConflictDoUpdate to upsert based on ID
        const upsertedBatch = await db
          .insert(newQuestion)
          .values(batch)
          .onConflictDoUpdate({
            target: newQuestion.id,
            set: {
              testId: newQuestion.testId,
              groupId: newQuestion.groupId,
              component: newQuestion.component,
              contentJSONString: newQuestion.contentJSONString,
              options: newQuestion.options,
              start: newQuestion.start,
              end: newQuestion.end,
              audioUrl: newQuestion.audioUrl,
              updatedAt: newQuestion.updatedAt,
            },
          })
          .returning();
        upsertedCount += upsertedBatch.length;
        console.log(
          `✅ Upserted batch ${Math.floor(i / batchSize) + 1}: ${upsertedBatch.length} questions (${upsertedCount}/${transformedQuestions.length} total)`,
        );
      } catch (error) {
        console.error(
          `❌ Error upserting batch ${Math.floor(i / batchSize) + 1}:`,
          error,
        );

        // Try upserting one by one to identify problematic records
        console.log(
          "🔄 Attempting individual upserts to identify problematic records...",
        );
        for (const question of batch) {
          try {
            await db
              .insert(newQuestion)
              .values(question)
              .onConflictDoUpdate({
                target: newQuestion.id,
                set: {
                  testId: newQuestion.testId,
                  groupId: newQuestion.groupId,
                  component: newQuestion.component,
                  contentJSONString: newQuestion.contentJSONString,
                  options: newQuestion.options,
                  start: newQuestion.start,
                  end: newQuestion.end,
                  audioUrl: newQuestion.audioUrl,
                  updatedAt: newQuestion.updatedAt,
                },
              })
              .returning();
            upsertedCount++;
            console.log(`✅ Upserted question: ${question.id}`);
          } catch (individualError) {
            console.error(
              `❌ Failed to upsert question ${question.id}:`,
              individualError,
            );
          }
        }
      }
    }

    console.log(
      `🎉 Migration completed successfully! Upserted ${upsertedCount} out of ${transformedQuestions.length} questions.`,
    );

    // Verify migration
    console.log("🔍 Verifying migration...");
    const newQuestionsCount = await db.select().from(newQuestion);
    console.log(
      `✅ New database now contains ${newQuestionsCount.length} questions`,
    );
  } catch (error) {
    console.error("💥 Migration failed:", error);
    throw error;
  }
}

// Function to check for existing questions in new database
export async function checkExistingQuestions() {
  try {
    const existingQuestions = await db.select().from(newQuestion);
    console.log(
      `🔍 Found ${existingQuestions.length} existing questions in new database`,
    );

    if (existingQuestions.length > 0) {
      console.log(
        "📋 Existing question IDs:",
        existingQuestions.map((q) => q.id),
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error("❌ Error checking existing questions:", error);
    return false;
  }
}

// Function to clear all questions from new database (use with caution!)
export async function clearNewQuestions() {
  try {
    console.log("🗑️ Clearing all questions from new database...");
    await db.delete(newQuestion);
    console.log("✅ All questions cleared from new database");
  } catch (error) {
    console.error("❌ Error clearing questions:", error);
    throw error;
  }
}

// CLI execution
if (require.main === module) {
  migrateQuestions()
    .then(() => {
      console.log("🎉 Migration script completed successfully!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Migration script failed:", error);
      process.exit(1);
    });
}
