import { db } from "@/db";
import {
  questionGroup as questionGroupTable,
  question as questionTable,
} from "@/db/schema/test";
import { jsonContentToPlainText } from "@/lib/rich-text/utils";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { eq } from "drizzle-orm";
import { saveWritingFeedback } from "../database/writing";
import {
  createWritingTask1ScoringPrompt,
  createWritingTask2ScoringPrompt,
} from "../prompts/writing";
import { WritingScore, WritingScoreSchema } from "../schemas/writing";
import {
  ScoreWritingParams,
  ScoreWritingResponseParams,
  WritingScoreResult,
} from "../types/writing";
import { transformToUIFeedback } from "../utils/writing";

const scoreWritingTask1Response = async ({
  testSessionId,
  answer,
  question,
  questionGroup,
}: ScoreWritingResponseParams): Promise<WritingScore> => {
  const userResponse = answer.value as string;
  const questionPrompt = jsonContentToPlainText(
    JSON.parse(question.contentJSONString),
  );

  // Count words in the response
  const wordCount = userResponse.trim().split(/\s+/).length;
  const startTime = Date.now();

  // TODO: Extract image description from question group when image support is added
  const imageDescription = questionGroup?.image
    ? `Image: ${questionGroup.image}`
    : undefined;

  const prompt = createWritingTask1ScoringPrompt(
    questionPrompt,
    userResponse,
    wordCount,
    imageDescription,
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
    console.error("Error scoring writing task 1 response:", error);
    throw new Error("Failed to score writing task 1 response");
  }
};

const scoreWritingTask2Response = async ({
  testSessionId,
  answer,
  question,
  questionGroup,
}: ScoreWritingResponseParams): Promise<WritingScore> => {
  const userResponse = answer.value as string;
  const questionPrompt = jsonContentToPlainText(
    JSON.parse(question.contentJSONString),
  );

  // Count words in the response
  const wordCount = userResponse.trim().split(/\s+/).length;
  const startTime = Date.now();

  const prompt = createWritingTask2ScoringPrompt(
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
    console.error("Error scoring writing task 2 response:", error);
    throw new Error("Failed to score writing task 2 response");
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
      // Get the question group to determine the task type
      const questionGroup = await db
        .select()
        .from(questionGroupTable)
        .where(eq(questionGroupTable.id, writingQuestion.groupId))
        .limit(1);

      const questionType = questionGroup[0]?.type;

      let score: WritingScore;
      if (questionType === "academic_writing_1") {
        score = await scoreWritingTask1Response({
          testSessionId,
          answer,
          question: {
            contentJSONString: writingQuestion.contentJSONString,
          },
          questionGroup: {
            image: questionGroup[0]?.image,
          },
        });
      } else {
        // Default to Task 2 scoring for backward compatibility
        score = await scoreWritingTask2Response({
          testSessionId,
          answer,
          question: {
            contentJSONString: writingQuestion.contentJSONString,
          },
          questionGroup: {
            image: questionGroup[0]?.image,
          },
        });
      }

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
