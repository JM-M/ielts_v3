import { db } from "@/db";
import { answerKey } from "@/db/schema/test";
import { AnswerKey } from "@/modules/test/types";
import { v4 as uuidv4 } from "uuid";

// Helper function to create answer key for a specific question
function createAnswerKeyForQuestion(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  question: any,
  questionNumber: number,
  questionType: string,
) {
  const { id: questionId, testId } = question;

  // Determine correct answers based on question type
  let correctAnswers: string[] = [];

  switch (questionType) {
    case "completion":
      // For completion questions, provide sample answers
      const sampleAnswers = [
        "spoken",
        "four",
        "thirty",
        "various",
        "Canadian",
        "recording",
        "completion",
        "neatly",
        "grammar",
        "sample",
      ];
      const answerIndex = (questionNumber - 1) % sampleAnswers.length;
      correctAnswers = [sampleAnswers[answerIndex]];
      break;

    case "single_mcq":
      // For single MCQ, default to option "a"
      correctAnswers = ["a"];
      break;

    case "multiple_mcq":
      // For multiple MCQ, 2 options are correct
      correctAnswers = ["b", "c"];
      break;

    case "true_false":
      // For true/false, alternate between true and false
      correctAnswers = [questionNumber % 2 === 0 ? "true" : "false"];
      break;

    case "academic_writing_1":
    case "academic_writing_2":
    case "speaking_part_1":
    case "speaking_part_2":
    case "speaking_part_3":
      // For writing and speaking tasks, use placeholder
      correctAnswers = ["assessment_required"];
      break;

    default:
      correctAnswers = ["sample_answer"];
  }

  return {
    id: uuidv4(),
    testId,
    questionId,
    questionNumber,
    correctAnswers,
    type: questionType,
  };
}

export async function seedAnswerKeys(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  insertedQuestions: any[],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  insertedGroups: any[],
) {
  console.log("🔑 Creating answer keys...");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const answerKeys: any[] = [];

  // Create a map of group IDs to question types for easy reference
  const groupTypeMap = new Map(
    insertedGroups.map((group) => [group.id, group.type]),
  );

  // Iterate through each question and create answer keys based on their start/end ranges
  for (const question of insertedQuestions) {
    const questionCount = question.end - question.start + 1;
    const questionType = groupTypeMap.get(question.groupId);

    if (!questionType) {
      console.warn(
        `⚠️ No question type found for question ${question.id} with group ${question.groupId}`,
      );
      continue; // Skip this question if no type is found
    }

    if (questionCount === 1) {
      // Single question - create one answer key
      const answerKey = createAnswerKeyForQuestion(
        question,
        question.start,
        questionType,
      );
      answerKeys.push(answerKey);
    } else {
      // Multiple questions - create answer keys for each question number in the range
      for (let i = 0; i < questionCount; i++) {
        const questionNumber = question.start + i;
        const answerKey = createAnswerKeyForQuestion(
          question,
          questionNumber,
          questionType,
        );
        answerKeys.push(answerKey);
      }
    }
  }

  let insertedAnswerKeys: AnswerKey[] = [];
  if (answerKeys.length > 0) {
    insertedAnswerKeys = await db
      .insert(answerKey)
      .values(answerKeys)
      .returning();
  }

  console.log(`✅ Created ${insertedAnswerKeys.length} answer keys`);
  return insertedAnswerKeys;
}
