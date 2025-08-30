"use server";

import { db } from "@/db";
import {
  answer,
  answerKey,
  question,
  testResult,
  testSession,
} from "@/db/schema/test";
import { conflictUpdateSetAllColumns } from "@/lib/db/utils";
import { eq, getTableColumns } from "drizzle-orm";
import { TestScoreResult } from "../../../types";
import { calculateComponentScore } from "../../../utils/scoring";
import { scoreWriting } from "./writing";

/**
 * Retrieves test session information from the database
 */
const getTestSession = async (testSessionId: string) => {
  const testSessionRecord = await db
    .select()
    .from(testSession)
    .where(eq(testSession.id, testSessionId));

  if (!testSessionRecord.length) {
    throw new Error("Test session not found");
  }

  return testSessionRecord[0];
};

/**
 * Fetches answers with their corresponding question component information
 */
const getAnswersWithComponent = async (testId: string) => {
  return await db
    .select({
      ...getTableColumns(answer),
      component: question.component,
    })
    .from(answer)
    .innerJoin(question, eq(answer.questionId, question.id))
    .where(eq(answer.testId, testId));
};

/**
 * Fetches answer keys with their corresponding question component information
 */
const getAnswerKeysWithComponent = async (testId: string) => {
  return await db
    .select({
      ...getTableColumns(answerKey),
      component: question.component,
    })
    .from(answerKey)
    .innerJoin(question, eq(answerKey.questionId, question.id))
    .where(eq(answerKey.testId, testId));
};

/**
 * Separates answers and answer keys by component type
 */
const separateByComponent = (
  answersWithComponent: any[],
  answerKeysWithComponent: any[],
) => {
  const readingAnswers = answersWithComponent
    .filter((answer) => answer.component === "reading")
    .map((answer) => ({ ...answer }));

  const listeningAnswers = answersWithComponent
    .filter((answer) => answer.component === "listening")
    .map((answer) => ({ ...answer }));

  const readingAnswerKeys = answerKeysWithComponent.filter(
    (key) => key.component === "reading",
  );

  const listeningAnswerKeys = answerKeysWithComponent.filter(
    (key) => key.component === "listening",
  );

  const writingAnswers = answersWithComponent.filter(
    (answer) => answer.component === "writing",
  );

  const speakingAnswers = answersWithComponent.filter(
    (answer) => answer.component === "speaking",
  );

  return {
    readingAnswers,
    listeningAnswers,
    readingAnswerKeys,
    listeningAnswerKeys,
    writingAnswers,
    speakingAnswers,
  };
};

/**
 * Calculates scores for reading and listening components
 */
const scoreReadingAndListening = (
  readingAnswers: any[],
  listeningAnswers: any[],
  readingAnswerKeys: any[],
  listeningAnswerKeys: any[],
) => {
  const readingScore = calculateComponentScore(
    readingAnswers,
    readingAnswerKeys,
  );

  const listeningScore = calculateComponentScore(
    listeningAnswers,
    listeningAnswerKeys,
  );

  return { readingScore, listeningScore };
};

/**
 * Updates answers with isCorrect field based on scoring results
 */
const updateAnswersWithIsCorrect = (
  readingScore: any,
  listeningScore: any,
  answersWithComponent: any[],
) => {
  return [...readingScore.scoredAnswers, ...listeningScore.scoredAnswers]
    .map((scoredAnswer) => {
      const originalAnswer = answersWithComponent.find(
        (answer) => answer.id === scoredAnswer.id,
      );
      if (!originalAnswer) {
        return null;
      }
      return { ...originalAnswer, isCorrect: scoredAnswer.correct };
    })
    .filter((answer) => answer !== null);
};

/**
 * Saves updated answers to the database
 */
const saveUpdatedAnswers = async (answersWithIsCorrect: any[]) => {
  if (answersWithIsCorrect.length > 0) {
    await db
      .insert(answer)
      .values(answersWithIsCorrect)
      .onConflictDoUpdate({
        target: [answer.id],
        set: conflictUpdateSetAllColumns(answer),
      });
  }
};

/**
 * Calculates the overall band score from component scores
 */
const calculateOverallBandScore = (readingScore: any, listeningScore: any) => {
  const rawAverageBandScore =
    (readingScore.bandScore + listeningScore.bandScore) / 2;
  return Math.round(rawAverageBandScore * 2) / 2;
};

/**
 * Saves test results to the database
 */
const saveTestResults = async (
  userId: string,
  testId: string,
  testSessionId: string,
  readingScore: any,
  listeningScore: any,
  overallBandScore: number,
) => {
  await db.insert(testResult).values({
    userId,
    testId,
    testSessionId,
    readingScore: readingScore.totalScore,
    listeningScore: listeningScore.totalScore,
    readingBand: readingScore.bandScore,
    listeningBand: listeningScore.bandScore,
    overallBand: overallBandScore,
  } as any);
};

/**
 * Builds the final test score result object
 */
const buildTestScoreResult = (
  readingScore: any,
  listeningScore: any,
  overallBandScore: number,
): TestScoreResult => {
  return {
    reading: readingScore,
    listening: listeningScore,
    overall: {
      totalScore: readingScore.totalScore + listeningScore.totalScore,
      totalQuestions:
        readingScore.totalQuestions + listeningScore.totalQuestions,
      scoredAnswers: [
        ...readingScore.scoredAnswers,
        ...listeningScore.scoredAnswers,
      ],
      bandScore: overallBandScore,
    },
  };
};

export const scoreTest = async (
  testSessionId: string,
): Promise<TestScoreResult> => {
  // Get test session information
  const { testId, userId } = await getTestSession(testSessionId);

  // Fetch answers and answer keys with component information
  const answersWithComponent = await getAnswersWithComponent(testId);
  const answerKeysWithComponent = await getAnswerKeysWithComponent(testId);

  // Separate by component type
  const {
    readingAnswers,
    listeningAnswers,
    readingAnswerKeys,
    listeningAnswerKeys,
    writingAnswers,
  } = separateByComponent(answersWithComponent, answerKeysWithComponent);

  // Fire writing and speaking scoring
  await scoreWriting({
    testSessionId,
    answers: writingAnswers,
  });

  // Calculate component scores
  const { readingScore, listeningScore } = scoreReadingAndListening(
    readingAnswers,
    listeningAnswers,
    readingAnswerKeys,
    listeningAnswerKeys,
  );

  // Update answers with correctness information
  const answersWithIsCorrect = updateAnswersWithIsCorrect(
    readingScore,
    listeningScore,
    answersWithComponent,
  );

  // Save updated answers
  await saveUpdatedAnswers(answersWithIsCorrect);

  // Calculate overall band score
  const overallBandScore = calculateOverallBandScore(
    readingScore,
    listeningScore,
  );

  // Save test results
  await saveTestResults(
    userId,
    testId,
    testSessionId,
    readingScore,
    listeningScore,
    overallBandScore,
  );

  // Return final result
  return buildTestScoreResult(readingScore, listeningScore, overallBandScore);
};
