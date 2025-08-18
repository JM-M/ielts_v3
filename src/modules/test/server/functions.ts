"use server";

import { db } from "@/db";
import {
  answer,
  answerKey,
  passage,
  question,
  questionGroup,
  test,
} from "@/db/schema/test";
import { eq } from "drizzle-orm";
import { Answer, Test, TestScoreResult } from "../types";
import { calculateComponentScore } from "../utils/scoring";

export const getTest = async (testId: string) => {
  return (await db.select().from(test).where(eq(test.id, testId)))[0];
};

export const saveAnswers = async ({
  answers,
  testId,
}: {
  answers: Answer[];
  testId: string;
}) => {
  await db.insert(answer).values(
    answers.map((answer) => ({
      ...answer,
      testId,
    })),
  );
};

export const constructTest = async (testId: string): Promise<Test | null> => {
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

  // Construct the Test object according to the interface
  const constructedTest: Test = {
    id: testData.id,
    name: testData.name,
    type: testData.type,
    allotedTimeSeconds: testData.allotedTimeSeconds,
    passages: passages.map((p) => ({
      id: p.id,
      part: p.part,
      title: p.title || undefined,
      content: p.content,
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
      contentJSONstring: q.contentJSONstring,
      options: q.options || undefined,
      start: q.start,
      end: q.end,
      audioUrl: q.audioUrl || undefined,
    })),
  };

  return constructedTest;
};

export const scoreTest = async (testId: string): Promise<TestScoreResult> => {
  // Get answers with question component information
  const answersWithComponent = await db
    .select({
      id: answer.id,
      testId: answer.testId,
      questionId: answer.questionId,
      questionNumber: answer.questionNumber,
      value: answer.value,
      type: answer.type,
      component: question.component,
      createdAt: answer.createdAt,
      updatedAt: answer.updatedAt,
    })
    .from(answer)
    .innerJoin(question, eq(answer.questionId, question.id))
    .where(eq(answer.testId, testId));

  // Get answer keys with question component information for filtering
  const answerKeysWithComponent = await db
    .select({
      id: answerKey.id,
      testId: answerKey.testId,
      questionId: answerKey.questionId,
      questionNumber: answerKey.questionNumber,
      correctAnswers: answerKey.correctAnswers,
      type: answerKey.type,
      component: question.component,
      createdAt: answerKey.createdAt,
      updatedAt: answerKey.updatedAt,
    })
    .from(answerKey)
    .innerJoin(question, eq(answerKey.questionId, question.id))
    .where(eq(answerKey.testId, testId));

  // Separate answers and answer keys by component
  const readingAnswers = answersWithComponent.filter(
    (answer) => answer.component === "reading",
  );
  const listeningAnswers = answersWithComponent.filter(
    (answer) => answer.component === "listening",
  );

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

  console.log("🔍 Reading answers:", readingAnswers.length);
  console.log("🔍 Reading answer keys:", readingAnswerKeys.length);
  console.log("🔍 Reading score:", readingScore.scoredAnswers.length);

  console.log("🔍 Listening answers:", listeningAnswers.length);
  console.log("🔍 Listening answer keys:", listeningAnswerKeys.length);
  console.log("🔍 Listening score:", listeningScore.scoredAnswers.length);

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
    },
  };
};
