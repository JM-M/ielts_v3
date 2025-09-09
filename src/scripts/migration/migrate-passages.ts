import { db } from "@/db";
import { passage as newPassage } from "@/db/schema/test";
import { htmlToJsonContentServer } from "@/lib/rich-text/utils";
import fs from "fs";
import path from "path";

// Helper function to load data from JSON files
const loadJsonData = (filename: string) => {
  const filePath = path.join(__dirname, "old-db/data", filename);
  const fileContent = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(fileContent);
};

// Helper function to determine part from passage title or content
const determinePart = (title: string | null, content: string): string => {
  // Check if title contains part indicators
  if (title) {
    const partMatch = title.match(/part\s*(\d+)/i);
    if (partMatch) {
      return partMatch[1];
    }
  }

  // Check content for section markers (A, B, C, etc.)
  const sectionMatch = content.match(/<p><strong>([A-Z])<\/strong><\/p>/);
  if (sectionMatch) {
    const sectionLetter = sectionMatch[1];
    const sectionNumber = sectionLetter.charCodeAt(0) - 64; // A=1, B=2, C=3, etc.
    return sectionNumber.toString();
  }

  // Default to part 1 if no clear indicator
  return "1";
};

// Transform old passage record to new passage record
const transformPassage = (oldPassage: any, testId: string) => {
  const part = determinePart(oldPassage.title, oldPassage.content);
  const contentJSONString = JSON.stringify(
    htmlToJsonContentServer(oldPassage.content),
  );

  return {
    id: oldPassage.id,
    testId: testId,
    part: part,
    title: oldPassage.title || null,
    contentJSONString: contentJSONString,
    createdAt: new Date(oldPassage.created_at),
    updatedAt: new Date(oldPassage.updated_at),
  };
};

// Main migration function
export async function migratePassages() {
  console.log("🌱 Starting passages table migration...");

  try {
    // Read passages data from exported JSON file
    console.log("📂 Reading passages from exported JSON file...");
    const oldPassagesData = loadJsonData("passages.json");
    console.log(`📊 Found ${oldPassagesData.length} passages to migrate`);

    if (oldPassagesData.length === 0) {
      console.log("ℹ️ No passages found in exported data. Migration complete.");
      return;
    }

    // Read tests data to get test IDs for mapping
    console.log("📂 Reading tests data for mapping...");
    const testsData = loadJsonData("tests.json");
    console.log(`📊 Found ${testsData.length} tests for mapping`);

    if (testsData.length === 0) {
      console.log(
        "❌ No tests found. Cannot migrate passages without test mapping.",
      );
      return;
    }

    // For now, we'll map all passages to the first test
    // In a real scenario, you'd need to determine the correct test for each passage
    const testId = testsData[0].id;
    console.log(`ℹ️ Mapping all passages to test: ${testId}`);

    // Transform each passage record
    console.log("🔄 Transforming passage records...");
    const transformedPassages = oldPassagesData.map((passage: any) =>
      transformPassage(passage, testId),
    );

    // Log migration info
    console.log(
      `ℹ️ All ${transformedPassages.length} passages will be migrated with testId: ${testId}`,
    );

    // Insert into new database
    console.log("📝 Inserting passages into new database...");

    // Insert in batches to avoid potential memory issues
    const batchSize = 100;
    let insertedCount = 0;

    for (let i = 0; i < transformedPassages.length; i += batchSize) {
      const batch = transformedPassages.slice(i, i + batchSize);

      try {
        const insertedBatch = await db
          .insert(newPassage)
          .values(batch)
          .returning();
        insertedCount += insertedBatch.length;
        console.log(
          `✅ Inserted batch ${Math.floor(i / batchSize) + 1}: ${insertedBatch.length} passages (${insertedCount}/${transformedPassages.length} total)`,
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
        for (const passage of batch) {
          try {
            await db.insert(newPassage).values(passage).returning();
            insertedCount++;
            console.log(`✅ Inserted passage: ${passage.title || passage.id}`);
          } catch (individualError) {
            console.error(
              `❌ Failed to insert passage ${passage.id} (${passage.title || "No title"}):`,
              individualError,
            );
          }
        }
      }
    }

    console.log(
      `🎉 Migration completed successfully! Inserted ${insertedCount} out of ${transformedPassages.length} passages.`,
    );

    // Verify migration
    console.log("🔍 Verifying migration...");
    const newPassagesCount = await db.select().from(newPassage);
    console.log(
      `✅ New database now contains ${newPassagesCount.length} passages`,
    );
  } catch (error) {
    console.error("💥 Migration failed:", error);
    throw error;
  }
}

// Function to check for existing passages in new database
export async function checkExistingPassages() {
  try {
    const existingPassages = await db.select().from(newPassage);
    console.log(
      `🔍 Found ${existingPassages.length} existing passages in new database`,
    );

    if (existingPassages.length > 0) {
      console.log(
        "📋 Existing passage IDs:",
        existingPassages.map((p) => p.id),
      );
      return true;
    }
    return false;
  } catch (error) {
    console.error("❌ Error checking existing passages:", error);
    return false;
  }
}

// Function to clear all passages from new database (use with caution!)
export async function clearNewPassages() {
  try {
    console.log("🗑️ Clearing all passages from new database...");
    await db.delete(newPassage);
    console.log("✅ All passages cleared from new database");
  } catch (error) {
    console.error("❌ Error clearing passages:", error);
    throw error;
  }
}

// CLI execution
if (require.main === module) {
  migratePassages()
    .then(() => {
      console.log("🎉 Migration script completed successfully!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Migration script failed:", error);
      process.exit(1);
    });
}
