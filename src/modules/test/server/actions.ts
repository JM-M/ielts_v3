"use server";

import { db } from "@/db";
import {
  answer,
  answerKey,
  passage,
  passageHighlight,
  question,
  questionGroup,
  recording,
  test,
  testResult,
  testSession,
  transcriptHighlight,
} from "@/db/schema/test";
import { conflictUpdateSetAllColumns } from "@/lib/db/utils";
import { eq, getTableColumns, InferInsertModel } from "drizzle-orm";
import { Test, TestScoreResult } from "../types";
import { calculateComponentScore } from "../utils/scoring";

export const saveAnswers = async (
  answers: InferInsertModel<typeof answer>[],
) => {
  await db
    .insert(answer)
    .values(answers)
    .onConflictDoUpdate({
      target: [answer.id],
      set: conflictUpdateSetAllColumns(answer),
    });
};

export const constructTest = async (
  testSessionId: string,
): Promise<Test | null> => {
  const testSessionRecord = await db
    .select()
    .from(testSession)
    .where(eq(testSession.id, testSessionId));
  if (!testSessionRecord.length) return null;

  const { testId } = testSessionRecord[0];

  // Fetch the test record
  const testRecord = await db.select().from(test).where(eq(test.id, testId));
  if (!testRecord.length) return null;

  const testData = testRecord[0];

  // Fetch all passages for this test
  const passages = await db
    .select()
    .from(passage)
    .where(eq(passage.testId, testId));

  // Fetch all question groups for this test
  const groups = await db
    .select()
    .from(questionGroup)
    .where(eq(questionGroup.testId, testId));

  // Fetch all questions for this test
  const questions = await db
    .select()
    .from(question)
    .where(eq(question.testId, testId));

  // Fetch all passage segment highlights for this test
  const passageHighlights = await db
    .select()
    .from(passageHighlight)
    .where(eq(passageHighlight.testId, testId));

  // Fetch all recordings for this test
  const recordings = await db
    .select()
    .from(recording)
    .where(eq(recording.testId, testId));

  // Construct the Test object according to the interface
  const constructedTest: Test = {
    id: testData.id,
    name: testData.name,
    type: testData.type,
    allotedTimeSeconds: testData.allotedTimeSeconds,
    recordings: recordings.map((r) => ({
      id: r.id,
      part: r.part,
      audioUrl: r.audioUrl,
    })),
    passages: passages.map((p) => ({
      id: p.id,
      part: p.part,
      title: p.title || undefined,
      contentJSONString: p.contentJSONString,
    })),
    passageHighlights: passageHighlights.map((p) => ({
      id: p.id,
      questionId: p.questionId,
      questionNumber: p.questionNumber,
      passageId: p.passageId,
      startPos: p.startPos,
      endPos: p.endPos,
      nodePath: p.nodePath as number[],
    })),
    groups: groups.map((g) => ({
      id: g.id,
      component: g.component,
      part: g.part,
      type: g.type,
      title: g.title || undefined,
      image: g.image || undefined,
      instruction: g.instruction || undefined,
      matchOptions: g.matchOptions || [],
      start: g.start,
      end: g.end,
    })),
    questions: questions.map((q) => ({
      id: q.id,
      component: q.component,
      groupId: q.groupId,
      contentJSONString: q.contentJSONString,
      options: q.options || undefined,
      start: q.start,
      end: q.end,
      audioUrl: q.audioUrl || undefined,
    })),
  };

  return constructedTest;
};

export const scoreTest = async (
  testSessionId: string,
): Promise<TestScoreResult> => {
  const testSessionRecord = await db
    .select()
    .from(testSession)
    .where(eq(testSession.id, testSessionId));
  if (!testSessionRecord.length) {
    throw new Error("Test session not found");
  }

  const { testId, userId } = testSessionRecord[0];

  // Get answers with question component information
  const answersWithComponent = await db
    .select({
      ...getTableColumns(answer),
      component: question.component,
    })
    .from(answer)
    .innerJoin(question, eq(answer.questionId, question.id))
    .where(eq(answer.testId, testId));

  // Get answer keys with question component information for filtering
  const answerKeysWithComponent = await db
    .select({
      ...getTableColumns(answerKey),
      component: question.component,
    })
    .from(answerKey)
    .innerJoin(question, eq(answerKey.questionId, question.id))
    .where(eq(answerKey.testId, testId));

  // Separate answers and answer keys by component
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

  // Calculate scores for each component separately
  const readingScore = calculateComponentScore(
    readingAnswers,
    readingAnswerKeys,
  );
  const listeningScore = calculateComponentScore(
    listeningAnswers,
    listeningAnswerKeys,
  );

  // Update answers with isCorrect field
  const answersWithIsCorrect = [
    ...readingScore.scoredAnswers,
    ...listeningScore.scoredAnswers,
  ]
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

  if (answersWithIsCorrect.length > 0) {
    // Upsert answers with isCorrect field
    await db
      .insert(answer)
      .values(answersWithIsCorrect)
      .onConflictDoUpdate({
        target: [answer.id],
        set: conflictUpdateSetAllColumns(answer),
      });
  }

  // Calculate average and round to nearest 0.5
  const rawAverageBandScore =
    (readingScore.bandScore + listeningScore.bandScore) / 2;
  const overallBandScore = Math.round(rawAverageBandScore * 2) / 2;

  // Save results to testResult table
  await db.insert(testResult).values({
    userId, // TODO: Fix this type error (remove 'as any' below)
    testId,
    testSessionId,
    readingScore: readingScore.totalScore,
    listeningScore: listeningScore.totalScore,
    readingBand: readingScore.bandScore,
    listeningBand: listeningScore.bandScore,
    overallBand: overallBandScore,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any);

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

export const getResult = async (testSessionId: string) => {
  console.log("getting result");
  const result = (
    await db
      .select()
      .from(testResult)
      .where(eq(testResult.testSessionId, testSessionId))
  )[0];
  return result || null;
};

export const getAnswers = async (testSessionId: string) => {
  const answers = await db
    .select()
    .from(answer)
    .where(eq(answer.testSessionId, testSessionId));
  return answers;
};

export const getAnswerKeys = async (testId: string) => {
  const answerKeys = await db
    .select()
    .from(answerKey)
    .where(eq(answerKey.testId, testId));
  return answerKeys;
};

export const getTranscriptHighlights = async (testId: string) => {
  const transcriptHighlights = await db
    .select()
    .from(transcriptHighlight)
    .where(eq(transcriptHighlight.testId, testId));
  return transcriptHighlights;
};
