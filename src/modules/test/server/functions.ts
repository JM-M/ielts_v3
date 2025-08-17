"use server";

import { db } from "@/db";
import {
  answer,
  passage,
  question,
  questionGroup,
  test,
} from "@/db/schema/test";
import { eq } from "drizzle-orm";
import { Test } from "../types";

export const getTest = async (testId: string) => {
  return (await db.select().from(test).where(eq(test.id, testId)))[0];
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

  const scoreTest = async (testId: string) => {
    const answers = await db
      .select()
      .from(answer)
      .where(eq(answer.testId, testId));
  };

  return constructedTest;
};
