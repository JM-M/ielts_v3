"use server";

import { db } from "@/db";
import {
  passage,
  question,
  questionGroup,
  recording,
  test,
  testSession,
} from "@/db/schema/test";
import { auth } from "@/lib/auth";
import {
  ListeningPart,
  QuestionType,
  ReadingPart,
  SpeakingPart,
} from "@/modules/test/types";
import { PaginationParams } from "@/types/api";
import { and, desc, eq, getTableColumns } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const fetchFullTests = async ({ page, pageSize }: PaginationParams) => {
  // TODO: Filter by ielts type (academic or general training)
  const tests = await db
    .select()
    .from(test)
    .where(eq(test.type, "full_test"))
    .orderBy(desc(test.name))
    .offset(page * pageSize)
    .limit(pageSize);
  return tests;
};

export const fetchWritingTests = async ({
  page,
  pageSize,
  type,
}: PaginationParams & {
  type: QuestionType;
}) => {
  const writingQuestions = await db
    .select({
      ...getTableColumns(question),
      type: questionGroup.type,
      testName: test.name,
    })
    .from(question)
    .leftJoin(questionGroup, eq(question.groupId, questionGroup.id))
    .leftJoin(test, eq(questionGroup.testId, test.id))
    .where(and(eq(question.component, "writing"), eq(questionGroup.type, type)))
    .orderBy(desc(test.name))
    .offset(page * pageSize)
    .limit(pageSize);
  return writingQuestions;
};

export const fetchSpeakingTests = async ({
  page,
  pageSize,
  part,
}: PaginationParams & {
  part: SpeakingPart;
}) => {
  const speakingQuestions = await db
    .select({
      ...getTableColumns(question),
      part: questionGroup.part,
      testName: test.name,
    })
    .from(question)
    .leftJoin(questionGroup, eq(questionGroup.id, question.groupId))
    .leftJoin(test, eq(questionGroup.testId, test.id))
    .where(
      and(eq(question.component, "speaking"), eq(questionGroup.part, part)),
    )
    .orderBy(desc(test.name))
    .offset(page * pageSize)
    .limit(pageSize);
  return speakingQuestions;
};

export const fetchListeningTests = async ({
  page,
  pageSize,
  part,
}: PaginationParams & {
  part: ListeningPart;
}) => {
  const listeningRecordings = await db
    .select({ ...getTableColumns(recording), testName: test.name })
    .from(recording)
    .leftJoin(test, eq(recording.testId, test.id))
    // .where(eq(recording.part, part))
    .orderBy(desc(test.name))
    .offset(page * pageSize)
    .limit(pageSize);
  return listeningRecordings;
};

export const fetchReadingTests = async ({
  page,
  pageSize,
  part,
}: PaginationParams & {
  part: ReadingPart;
}) => {
  const readingPassages = await db
    .select({ ...getTableColumns(passage), testName: test.name })
    .from(passage)
    .leftJoin(test, eq(passage.testId, test.id))
    .where(eq(passage.part, part))
    .orderBy(desc(test.name))
    .offset(page * pageSize)
    .limit(pageSize);

  return readingPassages;
};

export const startTest = async (testId: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("Unauthorized");
  }

  const userId = session.user.id;

  // Create test session
  const [createdTestSession] = await db
    .insert(testSession)
    .values({
      userId,
      testId,
    })
    .returning();

  redirect(`/tests/${createdTestSession.id}`);
};
