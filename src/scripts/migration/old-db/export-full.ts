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

async function exportSingleTable(tableName: string) {
  try {
    console.log(`\n=== Processing table: ${tableName} ===`);
    console.log(`Starting at: ${new Date().toISOString()}`);

    // Get row count first
    console.log(`Getting row count...`);
    const countResult =
      await oldSql`SELECT COUNT(*) as count FROM ${oldSql(tableName)}`;
    const rowCount = parseInt(countResult[0].count);
    console.log(`Row count: ${rowCount}`);

    if (rowCount === 0) {
      console.log(`Skipping ${tableName} (empty table)`);
      return { tableName, rowCount: 0 };
    }

    // Fetch all data from the table
    console.log(`Fetching data...`);
    const startFetch = Date.now();
    const data = await oldSql`SELECT * FROM ${oldSql(tableName)}`;
    const fetchTime = Date.now() - startFetch;
    console.log(`Fetched ${data.length} rows in ${fetchTime}ms`);

    // Save to JSON file
    const dataDir = path.join(__dirname, "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const filePath = path.join(dataDir, `${tableName}.json`);
    console.log(`Saving to file...`);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`Saved to: ${filePath}`);

    return { tableName, rowCount: data.length };
  } catch (error) {
    console.error(`Error processing ${tableName}:`, error);
    return { tableName, rowCount: 0, error: error.message };
  }
}

async function main() {
  console.log("Starting full export from old database...");
  console.log(`Tables to process: ${TABLES.length}`);
  console.log(`Start time: ${new Date().toISOString()}`);

  const results = [];
  const startTime = Date.now();

  for (let i = 0; i < TABLES.length; i++) {
    const tableName = TABLES[i];
    console.log(`\nProgress: ${i + 1}/${TABLES.length}`);

    const result = await exportSingleTable(tableName);
    results.push(result);

    console.log(`Completed ${tableName} at: ${new Date().toISOString()}`);

    // Small delay to avoid overwhelming the database
    if (i < TABLES.length - 1) {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  const endTime = Date.now();
  const totalTime = (endTime - startTime) / 1000;

  // Create summary
  const summary = {
    exportDate: new Date().toISOString(),
    totalTables: TABLES.length,
    results: results,
    totalRows: results.reduce((sum, r) => sum + (r.rowCount || 0), 0),
    totalTimeSeconds: totalTime,
  };

  const dataDir = path.join(__dirname, "data");
  const summaryPath = path.join(dataDir, "export-summary.json");
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));

  console.log("\n" + "=".repeat(60));
  console.log("FULL EXPORT COMPLETED!");
  console.log("=".repeat(60));
  console.log(`Total tables: ${TABLES.length}`);
  console.log(`Total rows: ${summary.totalRows}`);
  console.log(`Total time: ${totalTime.toFixed(2)} seconds`);
  console.log(`Summary saved to: ${summaryPath}`);

  console.log("\nTable Results:");
  results.forEach((r) => {
    console.log(
      `  ${r.tableName}: ${r.rowCount || 0} rows ${r.error ? `(ERROR: ${r.error})` : ""}`,
    );
  });

  await oldSql.end();
  console.log("\nDatabase connection closed.");
}

main().catch((error) => {
  console.error("Main error:", error);
  process.exit(1);
});
