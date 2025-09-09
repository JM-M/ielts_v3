import { db } from "@/db";
import { test as newTest } from "@/db/schema/test";
import { AllotedTimeSeconds, TestType } from "@/modules/test/types";
import fs from "fs";
import path from "path";

// Helper function to load data from JSON files
const loadJsonData = (filename: string) => {
  const filePath = path.join(__dirname, "old-db/data", filename);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent);
};

// Type mapping function - always returns "full_test"
const mapTestType = (oldType: string): TestType => {
  // Always return "full_test" regardless of original type
  return "full_test";
};

// Default time allocation for tests
const getDefaultAllotedTimeSeconds = (): AllotedTimeSeconds => ({
  listening: 30 * 60, // 30 minutes
  reading: 60 * 60, // 60 minutes
  writing: 60 * 60, // 60 minutes
});

// Transform old test record to new test record
const transformTest = (oldTest: any) => {
  return {
    id: oldTest.id,
    name: oldTest.name,
    type: mapTestType(oldTest.type),
    allotedTimeSeconds: getDefaultAllotedTimeSeconds(),
    createdAt: oldTest.createdAt,
    updatedAt: oldTest.updatedAt,
  };
};

// Main migration function
export async function migrateTests() {
  console.log("🌱 Starting tests table migration...");

  try {
    // Read tests data from exported JSON file
    console.log("📂 Reading tests from exported JSON file...");
    const oldTestsData = loadJsonData("tests.json");
    console.log(`📊 Found ${oldTestsData.length} tests to migrate`);

    if (oldTestsData.length === 0) {
      console.log("ℹ️ No tests found in exported data. Migration complete.");
      return;
    }

    // Transform each test record
    console.log("🔄 Transforming test records...");
    const transformedTests = oldTestsData.map(transformTest);

    // Log migration info
    console.log(
      `ℹ️ All ${transformedTests.length} tests will be migrated with type "full_test"`,
    );

    // Insert into new database
    console.log("📝 Inserting tests into new database...");

    // Insert in batches to avoid potential memory issues
    const batchSize = 100;
    let insertedCount = 0;

    for (let i = 0; i < transformedTests.length; i += batchSize) {
      const batch = transformedTests.slice(i, i + batchSize);

      try {
        const insertedBatch = await db
          .insert(newTest)
          .values(batch)
          .returning();
        insertedCount += insertedBatch.length;
        console.log(
          `✅ Inserted batch ${Math.floor(i / batchSize) + 1}: ${insertedBatch.length} tests (${insertedCount}/${transformedTests.length} total)`,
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
        for (const test of batch) {
          try {
            await db.insert(newTest).values(test).returning();
            insertedCount++;
            console.log(`✅ Inserted test: ${test.name}`);
          } catch (individualError) {
            console.error(
              `❌ Failed to insert test ${test.id} (${test.name}):`,
              individualError,
            );
          }
        }
      }
    }

    console.log(
      `🎉 Migration completed successfully! Inserted ${insertedCount} out of ${transformedTests.length} tests.`,
    );

    // Verify migration
    console.log("🔍 Verifying migration...");
    const newTestsCount = await db.select().from(newTest);
    console.log(`✅ New database now contains ${newTestsCount.length} tests`);
  } catch (error) {
    console.error("💥 Migration failed:", error);
    throw error;
  }
}

// Function to check for existing tests in new database
export async function checkExistingTests() {
  try {
    const existingTests = await db.select().from(newTest);
    console.log(
      `🔍 Found ${existingTests.length} existing tests in new database`,
    );

    if (existingTests.length > 0) {
      console.log(
        "📋 Existing test IDs:",
        existingTests.map((t) => t.id),
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error("❌ Error checking existing tests:", error);
    return false;
  }
}

// Function to clear all tests from new database (use with caution!)
export async function clearNewTests() {
  try {
    console.log("🗑️ Clearing all tests from new database...");
    await db.delete(newTest);
    console.log("✅ All tests cleared from new database");
  } catch (error) {
    console.error("❌ Error clearing tests:", error);
    throw error;
  }
}

// CLI execution
if (require.main === module) {
  migrateTests()
    .then(() => {
      console.log("🎉 Migration script completed successfully!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Migration script failed:", error);
      process.exit(1);
    });
}
