import { db } from "@/db";
import { answerKey as newAnswerKey } from "@/db/schema/test";
import { QuestionType } from "@/modules/test/types";
import fs from "fs";
import path from "path";

// Helper function to load data from JSON files
const loadJsonData = (filename: string) => {
  const filePath = path.join(__dirname, "old-db/data", filename);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent);
};

// Type mapping from old answer types to new question types
const mapAnswerType = (oldType: string): QuestionType => {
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
      `⚠️ Unknown answer type: ${oldType}, defaulting to completion`,
    );
    return "completion";
  }

  return mappedType;
};

// Transform old answer record to new answerKey record
const transformAnswerKey = (oldAnswer: any, question: any) => {
  return {
    id: oldAnswer.id,
    testId: oldAnswer.test_id,
    questionId: oldAnswer.question_id,
    questionNumber: question?.range?.[0] || question?.index || 1,
    correctAnswers: Array.isArray(oldAnswer.answer_keys)
      ? oldAnswer.answer_keys
      : [oldAnswer.answer_keys],
    type: mapAnswerType(oldAnswer.type),
    createdAt: new Date(oldAnswer.created_at),
    updatedAt: new Date(oldAnswer.updated_at),
  };
};

// Main migration function
export async function migrateAnswerKeys() {
  console.log("🌱 Starting answer keys table migration...");

  try {
    // Read answers data from exported JSON file
    console.log("📂 Reading answers from exported JSON file...");
    const oldAnswersData = loadJsonData("answers.json");
    console.log(`📊 Found ${oldAnswersData.length} answers to migrate`);

    if (oldAnswersData.length === 0) {
      console.log("ℹ️ No answers found in exported data. Migration complete.");
      return;
    }

    // Read questions data to get question numbers
    console.log("📂 Reading questions data for question number lookup...");
    const oldQuestionsData = loadJsonData("questions.json");
    console.log(
      `📊 Found ${oldQuestionsData.length} questions for question number lookup`,
    );

    // Create a lookup map of questions by ID
    const questionsById = oldQuestionsData.reduce(
      (acc: Record<string, any>, question: any) => {
        acc[question.id] = question;
        return acc;
      },
      {},
    );

    // Filter out answers with missing required fields
    console.log("🔄 Filtering and transforming answer key records...");
    const validAnswers = oldAnswersData.filter((oldAnswer: any) => {
      if (!oldAnswer.test_id) {
        console.warn(`⚠️ Skipping answer ${oldAnswer.id} - missing test_id`);
        return false;
      }
      if (!oldAnswer.question_id) {
        console.warn(
          `⚠️ Skipping answer ${oldAnswer.id} - missing question_id`,
        );
        return false;
      }
      if (!oldAnswer.answer_keys) {
        console.warn(
          `⚠️ Skipping answer ${oldAnswer.id} - missing answer_keys`,
        );
        return false;
      }
      return true;
    });

    console.log(
      `📊 Filtered to ${validAnswers.length} valid answers (${oldAnswersData.length - validAnswers.length} skipped due to missing required fields)`,
    );

    // Transform each answer record
    const transformedAnswerKeys = validAnswers.map((oldAnswer: any) => {
      const question = questionsById[oldAnswer.question_id];
      return transformAnswerKey(oldAnswer, question);
    });

    // Log migration info
    console.log(
      `ℹ️ All ${transformedAnswerKeys.length} answer keys will be migrated`,
    );

    // Upsert into new database
    console.log("📝 Upserting answer keys into new database...");

    // Upsert in batches to avoid potential memory issues
    const batchSize = 100;
    let upsertedCount = 0;

    for (let i = 0; i < transformedAnswerKeys.length; i += batchSize) {
      const batch = transformedAnswerKeys.slice(i, i + batchSize);

      try {
        // Use onConflictDoUpdate to upsert based on ID
        const upsertedBatch = await db
          .insert(newAnswerKey)
          .values(batch)
          .onConflictDoUpdate({
            target: newAnswerKey.id,
            set: {
              testId: newAnswerKey.testId,
              questionId: newAnswerKey.questionId,
              questionNumber: newAnswerKey.questionNumber,
              correctAnswers: newAnswerKey.correctAnswers,
              type: newAnswerKey.type,
              updatedAt: newAnswerKey.updatedAt,
            },
          })
          .returning();
        upsertedCount += upsertedBatch.length;
        console.log(
          `✅ Upserted batch ${Math.floor(i / batchSize) + 1}: ${upsertedBatch.length} answer keys (${upsertedCount}/${transformedAnswerKeys.length} total)`,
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
        for (const answerKey of batch) {
          try {
            await db
              .insert(newAnswerKey)
              .values(answerKey)
              .onConflictDoUpdate({
                target: newAnswerKey.id,
                set: {
                  testId: newAnswerKey.testId,
                  questionId: newAnswerKey.questionId,
                  questionNumber: newAnswerKey.questionNumber,
                  correctAnswers: newAnswerKey.correctAnswers,
                  type: newAnswerKey.type,
                  updatedAt: newAnswerKey.updatedAt,
                },
              })
              .returning();
            upsertedCount++;
            console.log(`✅ Upserted answer key: ${answerKey.id}`);
          } catch (individualError) {
            console.error(
              `❌ Failed to upsert answer key ${answerKey.id}:`,
              individualError,
            );
          }
        }
      }
    }

    console.log(
      `🎉 Migration completed successfully! Upserted ${upsertedCount} out of ${transformedAnswerKeys.length} answer keys.`,
    );

    // Verify migration
    console.log("🔍 Verifying migration...");
    const newAnswerKeysCount = await db.select().from(newAnswerKey);
    console.log(
      `✅ New database now contains ${newAnswerKeysCount.length} answer keys`,
    );
  } catch (error) {
    console.error("💥 Migration failed:", error);
    throw error;
  }
}

// Function to check for existing answer keys in new database
export async function checkExistingAnswerKeys() {
  try {
    const existingAnswerKeys = await db.select().from(newAnswerKey);
    console.log(
      `🔍 Found ${existingAnswerKeys.length} existing answer keys in new database`,
    );

    if (existingAnswerKeys.length > 0) {
      console.log(
        "📋 Existing answer key IDs:",
        existingAnswerKeys.map((ak) => ak.id),
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error("❌ Error checking existing answer keys:", error);
    return false;
  }
}

// Function to clear all answer keys from new database (use with caution!)
export async function clearNewAnswerKeys() {
  try {
    console.log("🗑️ Clearing all answer keys from new database...");
    await db.delete(newAnswerKey);
    console.log("✅ All answer keys cleared from new database");
  } catch (error) {
    console.error("❌ Error clearing answer keys:", error);
    throw error;
  }
}

// CLI execution
if (require.main === module) {
  migrateAnswerKeys()
    .then(() => {
      console.log("🎉 Migration script completed successfully!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Migration script failed:", error);
      process.exit(1);
    });
}
