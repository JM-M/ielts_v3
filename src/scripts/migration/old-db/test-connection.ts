import { oldDb } from "./connection";
import { questions } from "./schema";

async function testConnection() {
  try {
    console.log("Testing connection to old database...");
    
    // First, let's try a simple count query
    const countResult = await oldDb.select({ count: questions.id }).from(questions).limit(1);
    console.log("Connection successful! Database is accessible.");
    
    // Now let's get the total count
    const totalCount = await oldDb.execute(`SELECT COUNT(*) as count FROM questions`);
    console.log(`Total questions in database: ${totalCount[0].count}`);
    
    // Fetch just a few questions to test
    console.log("Fetching first 3 questions...");
    const sampleQuestions = await oldDb.select().from(questions).limit(3);
    
    console.log(`\nSample questions (${sampleQuestions.length}):`);
    sampleQuestions.forEach((question, index) => {
      console.log(`\n${index + 1}. ID: ${question.id}`);
      console.log(`   Content: ${question.content.substring(0, 50)}...`);
      console.log(`   Component: ${question.component}`);
      console.log(`   Type: ${question.type}`);
    });
    
    return sampleQuestions;
  } catch (error) {
    console.error("Connection test failed:", error);
    throw error;
  }
}

// Run the test
testConnection()
  .then(() => {
    console.log("\nConnection test completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Connection test failed:", error);
    process.exit(1);
  });
