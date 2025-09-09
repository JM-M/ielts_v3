import { db } from "@/db";
import { question as questionTable } from "@/db/schema/test";
import { jsonContentToPlainText } from "@/lib/rich-text/utils";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { eq } from "drizzle-orm";
import { saveWritingFeedback } from "../database/writing";
import { createWritingScoringPrompt } from "../prompts/writing";
import { WritingScore, WritingScoreSchema } from "../schemas/writing";
import {
  ScoreWritingParams,
  ScoreWritingResponseParams,
  WritingScoreResult,
} from "../types/writing";
import { transformToUIFeedback } from "../utils/writing";

const scoreWritingResponse = async ({
  testSessionId,
  answer,
  question,
}: ScoreWritingResponseParams): Promise<WritingScore> => {
  const userResponse = answer.value as string;
  const questionPrompt = jsonContentToPlainText(
    JSON.parse(question.contentJSONString),
  );

  // Count words in the response
  const wordCount = userResponse.trim().split(/\s+/).length;
  const startTime = Date.now();

  const prompt = createWritingScoringPrompt(
    questionPrompt,
    userResponse,
    wordCount,
  );

  try {
    const result = await generateObject({
      model: openai("gpt-4o"),
      schema: WritingScoreSchema,
      prompt,
    });

    // Save feedback to database
    const processingTime = Date.now() - startTime;
    await saveWritingFeedback(
      testSessionId,
      answer.questionId,
      result.object,
      processingTime,
    );

    return result.object;
  } catch (error) {
    console.error("Error scoring writing response:", error);
    throw new Error("Failed to score writing response");
  }
};

export const scoreWriting = async ({
  testSessionId,
  answers,
}: ScoreWritingParams): Promise<WritingScoreResult> => {
  const writingQuestions = await db
    .select()
    .from(questionTable)
    .where(eq(questionTable.component, "writing"));

  const writingScores: WritingScore[] = [];
  let totalWritingScore = 0;

  for (const answer of answers) {
    const writingQuestion = writingQuestions.find(
      (question) => question.id === answer.questionId,
    );
    if (writingQuestion) {
      const score = await scoreWritingResponse({
        testSessionId,
        answer,
        question: writingQuestion,
      });
      writingScores.push(score);
      totalWritingScore += score.bandScore;
    }
  }

  const averageWritingScore =
    writingScores.length > 0 ? totalWritingScore / writingScores.length : 0;

  return {
    writingScore: Math.round(averageWritingScore * 10) / 10, // Round to 1 decimal place
    speakingScore: 0, // This would be handled by a separate function
    detailedScores: writingScores,
    uiFeedback: writingScores.map(transformToUIFeedback), // UI-ready data
  };
};
