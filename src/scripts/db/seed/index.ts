// import { config } from "dotenv";
// import { seedAnswerKeys } from "./answer-keys";
// import { seedPassageHighlights } from "./passage-highlights";
// import { seedPassages } from "./passages";
// import { seedQuestionGroups } from "./question-groups";
// import { seedQuestions } from "./questions";
// import { seedRecordings } from "./recordings";
// import { seedTests, seedTestSessions } from "./tests";
// import { seedTranscriptHighlights } from "./transcript-highlights";
// import { seedUsers } from "./users";

// // Load environment variables
// config({ path: ".env.local" });

// async function seedDatabase() {
//   console.log("🌱 Starting database seed operation...");

//   try {
//     // Create users
//     const createdUsers = await seedUsers();

//     // Create test
//     const insertedTest = await seedTests();

//     // Create test session
//     const insertedTestSession = await seedTestSessions(
//       insertedTest.id,
//       createdUsers[0].id,
//     );

//     // Create recordings
//     const insertedRecordings = await seedRecordings(insertedTest.id);

//     // Create passages
//     const insertedPassages = await seedPassages(insertedTest.id);

//     // Create question groups
//     const insertedGroups = await seedQuestionGroups(insertedTest.id);

//     // Create a map of group IDs for easy reference
//     // Use component + start as key to avoid conflicts between different test components
//     const groupMap = new Map(
//       insertedGroups.map((group) => [
//         `${group.component}_${group.start}`,
//         group.id,
//       ]),
//     );

//     // Log the group map for debugging
//     console.log("🗺️ Group Map created:");
//     for (const [key, id] of groupMap.entries()) {
//       console.log(`  ${key} -> ${id}`);
//     }

//     // Create questions
//     const insertedQuestions = await seedQuestions(insertedTest.id, groupMap);

//     // Create answer keys
//     const insertedAnswerKeys = await seedAnswerKeys(
//       insertedQuestions,
//       insertedGroups,
//     );

//     // Create passage segment highlights
//     const insertedHighlights = await seedPassageHighlights(
//       insertedTest.id,
//       insertedQuestions,
//       insertedPassages,
//     );

//     // Create transcript highlights
//     const insertedTranscriptHighlights = await seedTranscriptHighlights(
//       insertedTest.id,
//       insertedQuestions,
//       insertedRecordings,
//     );

//     console.log("🎉 Database seeding completed successfully!");
//     console.log(`📊 Summary:`);
//     console.log(`   - Test: ${insertedTest.name}`);
//     console.log(
//       `   - Test Session: ${insertedTestSession.id} for user ${createdUsers[0].email}`,
//     );
//     console.log(`   - Recordings: ${insertedRecordings.length}`);
//     console.log(`   - Passages: ${insertedPassages.length}`);
//     console.log(`   - Question Groups: ${insertedGroups.length}`);
//     console.log(`   - Questions: ${insertedQuestions.length}`);
//     console.log(`   - Answer Keys: ${insertedAnswerKeys.length}`);
//     console.log(`   - Passage Highlights: ${insertedHighlights.length}`);
//     console.log(
//       `   - Transcript Highlights: ${insertedTranscriptHighlights.length}`,
//     );
//   } catch (error) {
//     console.error("❌ Error during database seeding:", error);
//     throw error;
//   }
// }

// // Run the script
// if (require.main === module) {
//   seedDatabase()
//     .then(() => {
//       console.log("🎉 Database seeding completed successfully!");
//       process.exit(0);
//     })
//     .catch((error) => {
//       console.error("💥 Database seeding failed:", error);
//       process.exit(1);
//     });
// }
