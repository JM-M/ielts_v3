import * as fs from "fs";
import * as path from "path";
import { oldSql } from "./connection";

// Define all tables in the old database schema
const TABLES = [
  "user",
  "account",
  "session",
  "authenticator",
  "verificationToken",
  "user_profile",
  "tests",
  "audio_scripts",
  "passages",
  "question_groups",
  "questions",
  "answers",
  "test_attempts",
  "question_attempts",
  "question_group_attempts",
  "study_plan_templates",
  "template_practice_sessions",
  "study_plan_practice_sessions",
  "writing_task_answers",
  "writing_task_scores_table",
];

async function exportTableData(tableName: string) {
  try {
    console.log(`Fetching data from table: ${tableName}...`);

    // Get row count first
    const countResult =
      await oldSql`SELECT COUNT(*) as count FROM ${oldSql(tableName)}`;
    const rowCount = countResult[0].count;

    console.log(`  Found ${rowCount} rows in ${tableName}`);

    if (rowCount === 0) {
      console.log(`  Skipping ${tableName} (empty table)`);
      return { tableName, rowCount: 0, data: [] };
    }

    // Fetch all data from the table
    const data = await oldSql`SELECT * FROM ${oldSql(tableName)}`;

    console.log(`  Successfully fetched ${data.length} rows from ${tableName}`);

    return { tableName, rowCount: data.length, data };
  } catch (error) {
    console.error(`  Error fetching data from ${tableName}:`, error);
    throw error;
  }
}

async function exportAllData() {
  const dataDir = path.join(__dirname, "data");

  // Ensure data directory exists
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  console.log("Starting export of all tables from old database...");
  console.log(`Data will be saved to: ${dataDir}`);
  console.log(`Tables to export: ${TABLES.length}\n`);

  const exportResults = [];
  const startTime = Date.now();

  try {
    for (const tableName of TABLES) {
      const result = await exportTableData(tableName);
      exportResults.push(result);

      // Save individual table data to JSON file
      if (result.data.length > 0) {
        const filePath = path.join(dataDir, `${tableName}.json`);
        fs.writeFileSync(filePath, JSON.stringify(result.data, null, 2));
        console.log(`  Saved to: ${filePath}`);
      }

      console.log(); // Empty line for readability
    }

    // Create summary file
    const summary = {
      exportDate: new Date().toISOString(),
      totalTables: TABLES.length,
      tables: exportResults.map((r) => ({
        tableName: r.tableName,
        rowCount: r.rowCount,
      })),
      totalRows: exportResults.reduce((sum, r) => sum + r.rowCount, 0),
    };

    const summaryPath = path.join(dataDir, "export-summary.json");
    fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));

    const endTime = Date.now();
    const duration = (endTime - startTime) / 1000;

    console.log("=".repeat(50));
    console.log("EXPORT COMPLETED SUCCESSFULLY!");
    console.log("=".repeat(50));
    console.log(`Total tables processed: ${TABLES.length}`);
    console.log(`Total rows exported: ${summary.totalRows}`);
    console.log(`Export duration: ${duration.toFixed(2)} seconds`);
    console.log(`Data saved to: ${dataDir}`);
    console.log(`Summary saved to: ${summaryPath}`);

    // Display table summary
    console.log("\nTable Summary:");
    exportResults.forEach((result) => {
      console.log(`  ${result.tableName}: ${result.rowCount} rows`);
    });

    return summary;
  } catch (error) {
    console.error("Export failed:", error);
    throw error;
  } finally {
    await oldSql.end();
  }
}

// Run the export if this script is executed directly
if (require.main === module) {
  console.log("Starting export script...");
  exportAllData()
    .then((summary) => {
      console.log(`\nExport completed successfully!`);
      process.exit(0);
    })
    .catch((error) => {
      console.error("Export failed:", error);
      process.exit(1);
    });
}

export { exportAllData, exportTableData };
