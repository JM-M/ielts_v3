import * as fs from "fs";
import * as path from "path";
import { oldSql } from "./connection";

// Process tables in smaller batches
const BATCH1 = [
  "user",
  "account",
  "session",
  "authenticator",
  "verificationToken",
];
const BATCH2 = [
  "user_profile",
  "tests",
  "audio_scripts",
  "passages",
  "question_groups",
];
const BATCH3 = [
  "questions",
  "answers",
  "test_attempts",
  "question_attempts",
  "question_group_attempts",
];
const BATCH4 = [
  "study_plan_templates",
  "template_practice_sessions",
  "study_plan_practice_sessions",
];
const BATCH5 = ["writing_task_answers", "writing_task_scores_table"];

const ALL_BATCHES = [BATCH1, BATCH2, BATCH3, BATCH4, BATCH5];

async function exportSingleTable(tableName: string) {
  try {
    console.log(`Processing: ${tableName}`);

    const countResult =
      await oldSql`SELECT COUNT(*) as count FROM ${oldSql(tableName)}`;
    const rowCount = parseInt(countResult[0].count);
    console.log(`  ${tableName}: ${rowCount} rows`);

    if (rowCount === 0) {
      return { tableName, rowCount: 0 };
    }

    const data = await oldSql`SELECT * FROM ${oldSql(tableName)}`;

    const dataDir = path.join(__dirname, "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const filePath = path.join(dataDir, `${tableName}.json`);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    console.log(`  Saved: ${filePath}`);

    return { tableName, rowCount: data.length };
  } catch (error) {
    console.error(`  Error: ${tableName} - ${error.message}`);
    return { tableName, rowCount: 0, error: error.message };
  }
}

async function processBatch(batch: string[], batchNum: number) {
  console.log(`\n=== BATCH ${batchNum} ===`);
  const results = [];

  for (const tableName of batch) {
    const result = await exportSingleTable(tableName);
    results.push(result);
  }

  return results;
}

async function main() {
  console.log("Starting batch export...");
  const allResults = [];

  for (let i = 0; i < ALL_BATCHES.length; i++) {
    const batchResults = await processBatch(ALL_BATCHES[i], i + 1);
    allResults.push(...batchResults);

    if (i < ALL_BATCHES.length - 1) {
      console.log(`\nBatch ${i + 1} completed. Waiting 1 second...`);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  // Create summary
  const summary = {
    exportDate: new Date().toISOString(),
    totalTables: allResults.length,
    results: allResults,
    totalRows: allResults.reduce((sum, r) => sum + (r.rowCount || 0), 0),
  };

  const dataDir = path.join(__dirname, "data");
  const summaryPath = path.join(dataDir, "export-summary.json");
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));

  console.log("\n" + "=".repeat(50));
  console.log("BATCH EXPORT COMPLETED!");
  console.log("=".repeat(50));
  console.log(`Total tables: ${allResults.length}`);
  console.log(`Total rows: ${summary.totalRows}`);

  allResults.forEach((r) => {
    console.log(
      `  ${r.tableName}: ${r.rowCount || 0} rows ${r.error ? `(ERROR)` : ""}`,
    );
  });

  await oldSql.end();
}

main().catch(console.error);
