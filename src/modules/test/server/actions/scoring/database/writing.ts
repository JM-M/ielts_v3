import { db } from "@/db";
import { writingFeedback } from "@/db/schema/test";
import { and, eq } from "drizzle-orm";
import { WritingScore } from "../schemas/writing";
import { transformToUIFeedback } from "../utils/writing";

// Function to save writing feedback to database
export const saveWritingFeedback = async (
  testSessionId: string,
  questionId: string,
  score: WritingScore,
  processingTimeMs: number,
) => {
  const uiFeedback = transformToUIFeedback(score);

  await db.insert(writingFeedback).values({
    testSessionId,
    questionId,
    overallScore: score.bandScore.toString(),
    wordCount: score.wordCount,
    taskAchievementScore: score.taskAchievement.score.toString(),
    coherenceCohesionScore: score.coherenceAndCohesion.score.toString(),
    lexicalResourceScore: score.lexicalResource.score.toString(),
    grammaticalRangeScore: score.grammaticalRangeAndAccuracy.score.toString(),
    feedbackData: uiFeedback,
    chartData: score.chartData,
    llmModel: "gpt-4o",
    llmVersion: "1.0", // Track prompt versions
    processingTimeMs,
  });
};

// Helper functions to retrieve feedback data
export const getWritingFeedbackBySession = async (testSessionId: string) => {
  return await db
    .select()
    .from(writingFeedback)
    .where(eq(writingFeedback.testSessionId, testSessionId));
};

export const getWritingFeedbackByQuestion = async (
  testSessionId: string,
  questionId: string,
) => {
  const result = await db
    .select()
    .from(writingFeedback)
    .where(
      and(
        eq(writingFeedback.testSessionId, testSessionId),
        eq(writingFeedback.questionId, questionId),
      ),
    );
  return result[0] || null;
};

export const getWritingFeedbackChartData = async (testSessionId: string) => {
  const result = await db
    .select({ chartData: writingFeedback.chartData })
    .from(writingFeedback)
    .where(eq(writingFeedback.testSessionId, testSessionId));
  return result.map((item) => item.chartData).flat();
};
