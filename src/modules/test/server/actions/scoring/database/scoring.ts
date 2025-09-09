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

/**
 * Retrieves test session information from the database
 */
export const getTestSession = async (testSessionId: string) => {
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
export const getAnswersWithComponent = async (testId: string) => {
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
export const getAnswerKeysWithComponent = async (testId: string) => {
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
 * Saves updated answers to the database
 */
export const saveUpdatedAnswers = async (answersWithIsCorrect: any[]) => {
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
 * Saves test results to the database
 */
export const saveTestResults = async (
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
