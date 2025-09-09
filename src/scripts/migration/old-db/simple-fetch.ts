import { oldSql } from "./connection";

async function simpleFetch() {
  try {
    console.log("Testing simple database connection...");

    // Test with a simple query first
    const result = await oldSql`SELECT COUNT(*) as count FROM questions`;
    console.log(`Total questions: ${result[0].count}`);

    // Fetch a few questions with basic info
    const questions = await oldSql`
      SELECT id, content, component, type, label 
      FROM questions 
      LIMIT 5
    `;

    console.log(`\nFetched ${questions.length} sample questions:`);
    questions.forEach((q, i) => {
      console.log(`${i + 1}. ${q.id} - ${q.component} - ${q.type}`);
      console.log(`   Content: ${q.content.substring(0, 60)}...`);
    });

    return questions;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  } finally {
    await oldSql.end();
  }
}

simpleFetch()
  .then(() => {
    console.log("\nSimple fetch completed!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Simple fetch failed:", error);
    process.exit(1);
  });
