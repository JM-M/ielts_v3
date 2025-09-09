import * as fs from "fs";
import * as path from "path";
import { oldSql } from "./connection";

// Start with just a few tables to test
const TEST_TABLES = ["user", "tests", "questions"];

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
  console.log("Starting debug export from old database...");
  console.log(`Test tables: ${TEST_TABLES.join(", ")}`);

  const results = [];

  for (let i = 0; i < TEST_TABLES.length; i++) {
    const tableName = TEST_TABLES[i];
    console.log(`\nProgress: ${i + 1}/${TEST_TABLES.length}`);

    const result = await exportSingleTable(tableName);
    results.push(result);

    console.log(`Completed ${tableName} at: ${new Date().toISOString()}`);
  }

  console.log("\n" + "=".repeat(50));
  console.log("DEBUG EXPORT COMPLETED!");
  console.log("=".repeat(50));

  results.forEach((r) => {
    console.log(
      `  ${r.tableName}: ${r.rowCount || 0} rows ${r.error ? `(ERROR: ${r.error})` : ""}`,
    );
  });

  await oldSql.end();
  console.log("Database connection closed.");
}

main().catch((error) => {
  console.error("Main error:", error);
  process.exit(1);
});
