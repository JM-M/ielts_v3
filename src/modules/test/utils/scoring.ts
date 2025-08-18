import { answer, answerKey } from "../../../db/schema/test";
import { QUESTION_TYPES } from "../constants";
import { ComponentScore, ScoredAnswer } from "../types";

export type QuestionType = (typeof QUESTION_TYPES)[number];

// Define types based on the table schemas
export type Answer = typeof answer.$inferSelect & { component?: string };
export type AnswerKey = typeof answerKey.$inferSelect & { component?: string };

/**
 * Check if a completion/short answer is correct (case insensitive)
 */
export function isCompletionAnswerCorrect(
  studentAnswer: string,
  correctAnswers: string[],
): boolean {
  const normalizedStudentAnswer = studentAnswer.trim().toLowerCase();
  return correctAnswers.some(
    (correctAnswer) =>
      correctAnswer.trim().toLowerCase() === normalizedStudentAnswer,
  );
}

/**
 * Check if a single MCQ answer is correct
 */
export function isSingleMCQAnswerCorrect(
  studentAnswer: string,
  correctAnswers: string[],
): boolean {
  return correctAnswers.includes(studentAnswer);
}

/**
 * Check if multiple MCQ answers are correct (order doesn't matter)
 */
export function isMultipleMCQAnswerCorrect(
  studentAnswers: string[],
  correctAnswers: string[],
): boolean {
  if (studentAnswers.length !== correctAnswers.length) {
    return false;
  }

  // Check if all student answers are in correct answers and vice versa
  const normalizedStudentAnswers = new Set(studentAnswers);
  const normalizedCorrectAnswers = new Set(correctAnswers);

  return (
    studentAnswers.every((answer) => normalizedCorrectAnswers.has(answer)) &&
    correctAnswers.every((answer) => normalizedStudentAnswers.has(answer))
  );
}

/**
 * Check if a true/false or yes/no answer is correct
 */
export function isBooleanAnswerCorrect(
  studentAnswer: string,
  correctAnswers: string[],
): boolean {
  return correctAnswers.includes(studentAnswer.toLowerCase());
}

/**
 * Score a single answer based on its type
 */
export function scoreSingleAnswer(
  answer: Answer,
  answerKey: AnswerKey,
): ScoredAnswer {
  let correct = false;

  switch (answerKey.type) {
    case "completion":
    case "short_answer":
      if (typeof answer.value === "string") {
        correct = isCompletionAnswerCorrect(
          answer.value,
          answerKey.correctAnswers,
        );
      }
      break;

    case "single_mcq":
      if (typeof answer.value === "string") {
        correct = isSingleMCQAnswerCorrect(
          answer.value,
          answerKey.correctAnswers,
        );
      }
      break;

    case "multiple_mcq":
      if (Array.isArray(answer.value)) {
        correct = isMultipleMCQAnswerCorrect(
          answer.value,
          answerKey.correctAnswers,
        );
      }
      break;

    case "true_false":
    case "yes_no":
      if (typeof answer.value === "string") {
        correct = isBooleanAnswerCorrect(
          answer.value,
          answerKey.correctAnswers,
        );
      }
      break;

    case "matching":
      // For matching, we'll need to implement based on your specific matching logic
      // For now, treating it as a simple array comparison
      if (Array.isArray(answer.value)) {
        correct = isMultipleMCQAnswerCorrect(
          answer.value,
          answerKey.correctAnswers,
        );
      }
      break;

    default:
      // For other question types, default to false
      correct = false;
  }

  return {
    ...answer,
    correct,
    score: correct ? 1 : 0,
  };
}

/**
 * Group answer keys by their actual question (handling start/end ranges)
 */
export function groupAnswerKeysByQuestion(
  answerKeys: AnswerKey[],
): Map<string, AnswerKey[]> {
  const groupedKeys = new Map<string, AnswerKey[]>();

  for (const answerKey of answerKeys) {
    const questionId = answerKey.questionId;
    if (!groupedKeys.has(questionId)) {
      groupedKeys.set(questionId, []);
    }
    groupedKeys.get(questionId)!.push(answerKey);
  }

  return groupedKeys;
}

/**
 * Find the matching answer key for a given answer
 */
export function findMatchingAnswerKey(
  answer: Answer,
  groupedAnswerKeys: Map<string, AnswerKey[]>,
): AnswerKey | null {
  const questionAnswerKeys = groupedAnswerKeys.get(answer.questionId);
  if (!questionAnswerKeys) return null;

  // Find the answer key that matches the question number
  return (
    questionAnswerKeys.find(
      (key) => key.questionNumber === answer.questionNumber,
    ) || null
  );
}

/**
 * Calculate score for a specific component (reading or listening)
 * This function handles the scoring logic for objective question types
 */
export function calculateComponentScore(
  answers: Answer[],
  answerKeys: AnswerKey[],
): ComponentScore {
  console.log(
    `🔍 Scoring ${answers.length} answers against ${answerKeys.length} answer keys`,
  );

  // Group answer keys by question ID to handle questions with start/end ranges
  const groupedAnswerKeys = groupAnswerKeysByQuestion(answerKeys);
  console.log(
    `📊 Grouped answer keys into ${groupedAnswerKeys.size} question groups`,
  );

  // Create a map of answered questions for quick lookup
  const answeredQuestions = new Map<string, Answer>();
  for (const answer of answers) {
    const key = `${answer.questionId}_${answer.questionNumber}`;
    answeredQuestions.set(key, answer);
  }

  // Score all questions from answer keys, not just answered ones
  const scoredAnswers: ScoredAnswer[] = [];

  for (const answerKey of answerKeys) {
    const key = `${answerKey.questionId}_${answerKey.questionNumber}`;
    const answer = answeredQuestions.get(key);

    if (answer) {
      // Question was answered - score it
      const scoredAnswer = scoreSingleAnswer(answer, answerKey);
      scoredAnswers.push(scoredAnswer);
      console.log(
        `✅ Question ${answerKey.questionNumber}: ${scoredAnswer.correct ? "Correct" : "Incorrect"} (${answer.component})`,
      );
    } else {
      // Question was not answered - mark as incorrect with 0 points
      // Try to get component from answerKey if it has it, otherwise default to "reading"
      const component = (answerKey as any).component || "reading";
      const unansweredAnswer: ScoredAnswer = {
        id: `unanswered_${answerKey.questionId}_${answerKey.questionNumber}`,
        testId: answerKey.testId,
        questionId: answerKey.questionId,
        questionNumber: answerKey.questionNumber,
        value: "", // Empty value for unanswered question
        type: answerKey.type,
        component,
        correct: false,
        score: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      scoredAnswers.push(unansweredAnswer);
      console.log(
        `❌ Question ${answerKey.questionNumber}: Not answered (marked as incorrect)`,
      );
    }
  }

  // Calculate total score
  const totalScore = scoredAnswers.reduce(
    (sum, answer) => sum + answer.score,
    0,
  );
  const totalQuestions = scoredAnswers.length;

  console.log(
    `🎯 Final Score: ${totalScore}/${totalQuestions} (${Math.round((totalScore / totalQuestions) * 100)}%)`,
  );

  return {
    totalScore,
    totalQuestions,
    scoredAnswers,
  };
}
