import { db } from "@/db";
import { questionGroup as newQuestionGroup } from "@/db/schema/test";
import { ComponentName, Instruction, QuestionType } from "@/modules/test/types";
import fs from "fs";
import path from "path";

// Helper function to load data from JSON files
const loadJsonData = (filename: string) => {
  const filePath = path.join(__dirname, "old-db/data", filename);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent);
};

// Type mapping from old question group types to new question types
const mapQuestionGroupType = (oldType: string): QuestionType => {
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
      `⚠️ Unknown question group type: ${oldType}, defaulting to completion`,
    );
    return "completion";
  }

  return mappedType;
};

// Map completion types based on old question group type
const getCompletionType = (
  oldType: string,
): "notes" | "table" | "summary" | "sentences" => {
  const completionTypeMapping: Record<
    string,
    "notes" | "table" | "summary" | "sentences"
  > = {
    notes_completion: "notes",
    summary_completion: "summary",
    table_completion: "table",
    writing_task_1: "sentences",
    writing_task_2: "sentences",
  };

  return completionTypeMapping[oldType] || "notes";
};

// Transform instruction text to JSONB format
const transformInstruction = (
  oldInstruction: string,
  oldType: string,
): Instruction => {
  const completionType = getCompletionType(oldType);

  return {
    text: oldInstruction,
    completionType: completionType,
    completionValueType: "one_word",
  };
};

// Calculate start and end from question ranges
const calculateStartEnd = (
  questions: any[],
): { start: number; end: number } => {
  if (!questions || questions.length === 0) {
    return { start: 1, end: 1 };
  }

  let minStart = Infinity;
  let maxEnd = -Infinity;

  questions.forEach((question) => {
    if (
      question.range &&
      Array.isArray(question.range) &&
      question.range.length >= 2
    ) {
      minStart = Math.min(minStart, question.range[0]);
      maxEnd = Math.max(maxEnd, question.range[1]);
    }
  });

  // If no valid ranges found, use question indices
  if (minStart === Infinity || maxEnd === -Infinity) {
    const indices = questions.map((q) => q.index || 1).sort((a, b) => a - b);
    return {
      start: indices[0] || 1,
      end: indices[indices.length - 1] || 1,
    };
  }

  return { start: minStart, end: maxEnd };
};

// Transform old question group record to new question group record
const transformQuestionGroup = (oldGroup: any, questions: any[]) => {
  const { start, end } = calculateStartEnd(questions);

  return {
    id: oldGroup.id,
    testId: oldGroup.test_id,
    component: oldGroup.component as ComponentName,
    type: mapQuestionGroupType(oldGroup.type),
    part: oldGroup.index?.toString() || "1",
    title: oldGroup.title,
    image: oldGroup.image,
    instruction: oldGroup.instruction
      ? transformInstruction(oldGroup.instruction, oldGroup.type)
      : undefined,
    matchOptions: oldGroup.matchOptions || [],
    start: start,
    end: end,
    createdAt: oldGroup.createdAt,
    updatedAt: oldGroup.updatedAt,
  };
};

// Main migration function
export async function migrateQuestionGroups() {
  console.log("🌱 Starting question groups table migration...");

  try {
    // Read question groups data from exported JSON file
    console.log("📂 Reading question groups from exported JSON file...");
    const oldQuestionGroupsData = loadJsonData("question_groups.json");
    console.log(
      `📊 Found ${oldQuestionGroupsData.length} question groups to migrate`,
    );

    if (oldQuestionGroupsData.length === 0) {
      console.log(
        "ℹ️ No question groups found in exported data. Migration complete.",
      );
      return;
    }

    // Read questions data to calculate start/end ranges
    console.log("📂 Reading questions data for range calculations...");
    const oldQuestionsData = loadJsonData("questions.json");
    console.log(
      `📊 Found ${oldQuestionsData.length} questions for range calculations`,
    );

    // Group questions by question_group_id for easier lookup
    const questionsByGroupId = oldQuestionsData.reduce(
      (acc: Record<string, any[]>, question: any) => {
        const groupId = question.question_group_id;
        if (!acc[groupId]) {
          acc[groupId] = [];
        }
        acc[groupId].push(question);
        return acc;
      },
      {},
    );

    // Filter out question groups with null test_id and transform the rest
    console.log("🔄 Filtering and transforming question group records...");
    const validGroups = oldQuestionGroupsData.filter((oldGroup: any) => {
      if (!oldGroup.test_id) {
        console.warn(
          `⚠️ Skipping question group ${oldGroup.id} - missing test_id`,
        );
        return false;
      }
      return true;
    });

    console.log(
      `📊 Filtered to ${validGroups.length} valid question groups (${oldQuestionGroupsData.length - validGroups.length} skipped due to missing test_id)`,
    );

    const transformedGroups = validGroups.map((oldGroup: any) => {
      const groupQuestions = questionsByGroupId[oldGroup.id] || [];
      return transformQuestionGroup(oldGroup, groupQuestions);
    });

    // Log migration info
    console.log(
      `ℹ️ All ${transformedGroups.length} question groups will be migrated`,
    );

    // Insert into new database
    console.log("�� Inserting question groups into new database...");

    // Insert in batches to avoid potential memory issues
    const batchSize = 100;
    let insertedCount = 0;

    for (let i = 0; i < transformedGroups.length; i += batchSize) {
      const batch = transformedGroups.slice(i, i + batchSize);

      try {
        const insertedBatch = await db
          .insert(newQuestionGroup)
          .values(batch)
          .returning();
        insertedCount += insertedBatch.length;
        console.log(
          `✅ Inserted batch ${Math.floor(i / batchSize) + 1}: ${insertedBatch.length} question groups (${insertedCount}/${transformedGroups.length} total)`,
        );
      } catch (error) {
        console.error(
          `❌ Error inserting batch ${Math.floor(i / batchSize) + 1}:`,
          error,
        );

        // Try inserting one by one to identify problematic records
        console.log(
          "🔄 Attempting individual insertions to identify problematic records...",
        );
        for (const group of batch) {
          try {
            await db.insert(newQuestionGroup).values(group).returning();
            insertedCount++;
            console.log(`✅ Inserted question group: ${group.id}`);
          } catch (individualError) {
            console.error(
              `❌ Failed to insert question group ${group.id}:`,
              individualError,
            );
          }
        }
      }
    }

    console.log(
      `🎉 Migration completed successfully! Inserted ${insertedCount} out of ${transformedGroups.length} question groups.`,
    );

    // Verify migration
    console.log("🔍 Verifying migration...");
    const newGroupsCount = await db.select().from(newQuestionGroup);
    console.log(
      `✅ New database now contains ${newGroupsCount.length} question groups`,
    );
  } catch (error) {
    console.error("💥 Migration failed:", error);
    throw error;
  }
}

// Function to check for existing question groups in new database
export async function checkExistingQuestionGroups() {
  try {
    const existingGroups = await db.select().from(newQuestionGroup);
    console.log(
      `🔍 Found ${existingGroups.length} existing question groups in new database`,
    );

    if (existingGroups.length > 0) {
      console.log(
        "📋 Existing question group IDs:",
        existingGroups.map((g) => g.id),
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error("❌ Error checking existing question groups:", error);
    return false;
  }
}

// Function to clear all question groups from new database (use with caution!)
export async function clearNewQuestionGroups() {
  try {
    console.log("🗑️ Clearing all question groups from new database...");
    await db.delete(newQuestionGroup);
    console.log("✅ All question groups cleared from new database");
  } catch (error) {
    console.error("❌ Error clearing question groups:", error);
    throw error;
  }
}

// CLI execution
if (require.main === module) {
  migrateQuestionGroups()
    .then(() => {
      console.log("🎉 Migration script completed successfully!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Migration script failed:", error);
      process.exit(1);
    });
}
