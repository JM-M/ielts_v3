import { oldDb } from "./connection";
import { questions } from "./schema";

async function fetchAllQuestions() {
  try {
    console.log("Starting to fetch all questions from the old database...");
    console.log("Connecting to database...");

    const allQuestions = await oldDb.select().from(questions);

    console.log(
      `Successfully fetched ${allQuestions.length} questions from the old database`,
    );

    // Display some basic statistics
    const componentStats = allQuestions.reduce(
      (acc, question) => {
        const component = question.component;
        acc[component] = (acc[component] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    console.log("\nQuestions by component:");
    Object.entries(componentStats).forEach(([component, count]) => {
      console.log(`  ${component}: ${count} questions`);
    });

    // Display some sample questions
    console.log("\nSample questions (first 5):");
    allQuestions.slice(0, 5).forEach((question, index) => {
      console.log(`\n${index + 1}. ID: ${question.id}`);
      console.log(
        `   Content: ${question.content.substring(0, 100)}${question.content.length > 100 ? "..." : ""}`,
      );
      console.log(`   Component: ${question.component}`);
      console.log(`   Type: ${question.type}`);
      console.log(`   Label: ${question.label || "N/A"}`);
    });

    return allQuestions;
  } catch (error) {
    console.error("Error fetching questions:", error);
    throw error;
  }
}

// Run the function if this script is executed directly
if (require.main === module) {
  console.log("Script started...");
  fetchAllQuestions()
    .then((questions) => {
      console.log(
        `\nScript completed successfully! Total questions fetched: ${questions.length}`,
      );
      process.exit(0);
    })
    .catch((error) => {
      console.error("Script failed with error:", error);
      process.exit(1);
    });
}

export { fetchAllQuestions };
