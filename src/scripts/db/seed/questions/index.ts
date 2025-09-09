import { db } from "@/db";
import { question } from "@/db/schema/test";
import { createListeningQuestions } from "./listening";
import { createReadingQuestions } from "./reading";
import { createSpeakingQuestions } from "./speaking";
import { createWritingQuestions } from "./writing";

export async function seedQuestions(
  testId: string,
  groupMap: Map<string, string>,
) {
  const listeningQuestions = createListeningQuestions(testId, groupMap);
  const readingQuestions = createReadingQuestions(testId, groupMap);
  const writingQuestions = createWritingQuestions(testId, groupMap);
  const speakingQuestions = createSpeakingQuestions(testId, groupMap);
  // Create questions
  const questions = [
    // ...listeningQuestions,
    // ...readingQuestions,
    ...writingQuestions,
    // ...speakingQuestions,
  ];

  console.log("❓ Creating questions...");
  const insertedQuestions = await db
    .insert(question)
    .values(questions)
    .returning();

  console.log(`✅ Created ${insertedQuestions.length} questions`);
  return insertedQuestions;
}
