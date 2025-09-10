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
  writingFeedback,
} from "@/db/schema/test";
import { conflictUpdateSetAllColumns } from "@/lib/db/utils";
import { and, eq, InferInsertModel } from "drizzle-orm";
import { Test } from "../../types";

export const saveAnswers = async (
  answers: InferInsertModel<typeof answer>[],
) => {
  await db
    .insert(answer)
    .values(answers)
    .onConflictDoUpdate({
      target: [answer.testSessionId, answer.questionId, answer.questionNumber],
      set: conflictUpdateSetAllColumns(answer),
    });
};

export const constructTest = async (
  testSessionId: string,
): Promise<Test | null> => {
  console.log("🔍 constructTest: Starting with testSessionId:", testSessionId);

  const testSessionRecord = await db
    .select()
    .from(testSession)
    .where(eq(testSession.id, testSessionId));

  console.log(
    "📊 constructTest: testSessionRecord found:",
    testSessionRecord.length > 0,
  );
  if (!testSessionRecord.length) {
    console.log(
      "❌ constructTest: No test session found for ID:",
      testSessionId,
    );
    return null;
  }

  const { testId } = testSessionRecord[0];
  console.log("🆔 constructTest: Found testId:", testId);

  // Fetch the test record
  const testRecord = await db.select().from(test).where(eq(test.id, testId));
  console.log("📊 constructTest: testRecord found:", testRecord.length > 0);
  if (!testRecord.length) {
    console.log("❌ constructTest: No test record found for testId:", testId);
    return null;
  }

  const testData = testRecord[0];
  console.log("📋 constructTest: testData:", {
    id: testData.id,
    name: testData.name,
    type: testData.type,
    allotedTimeSeconds: testData.allotedTimeSeconds,
  });

  // Fetch all passages for this test
  const passages = await db
    .select()
    .from(passage)
    .where(eq(passage.testId, testId));
  console.log("📄 constructTest: Found passages:", passages.length);

  // Fetch all question groups for this test
  const groups = await db
    .select()
    .from(questionGroup)
    .where(eq(questionGroup.testId, testId));
  console.log("📝 constructTest: Found question groups:", groups.length);

  // Fetch all questions for this test
  const questions = await db
    .select()
    .from(question)
    .where(eq(question.testId, testId));
  console.log("❓ constructTest: Found questions:", questions.length);

  // Fetch all passage segment highlights for this test
  const passageHighlights = await db
    .select()
    .from(passageHighlight)
    .where(eq(passageHighlight.testId, testId));
  console.log(
    "🎯 constructTest: Found passage highlights:",
    passageHighlights.length,
  );

  // Fetch all recordings for this test
  const recordings = await db
    .select()
    .from(recording)
    .where(eq(recording.testId, testId));
  console.log("🎵 constructTest: Found recordings:", recordings.length);

  // Construct the Test object according to the interface
  console.log("🔨 constructTest: Starting test construction...");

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

  console.log("✅ constructTest: Test construction completed successfully");
  console.log("📊 constructTest: Final test structure:", {
    id: constructedTest.id,
    name: constructedTest.name,
    type: constructedTest.type,
    recordingsCount: constructedTest.recordings.length,
    passagesCount: constructedTest.passages.length,
    passageHighlightsCount: constructedTest.passageHighlights.length,
    groupsCount: constructedTest.groups.length,
    questionsCount: constructedTest.questions.length,
  });

  return constructedTest;
};

export const getResult = async (testSessionId: string) => {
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

// Writing Feedback API functions
export const getWritingFeedback = async (testSessionId: string) => {
  const feedback = await db
    .select()
    .from(writingFeedback)
    .where(eq(writingFeedback.testSessionId, testSessionId));
  return feedback;
};

export const getWritingFeedbackByQuestion = async (
  testSessionId: string,
  questionId: string,
) => {
  const feedback = await db
    .select()
    .from(writingFeedback)
    .where(
      and(
        eq(writingFeedback.testSessionId, testSessionId),
        eq(writingFeedback.questionId, questionId),
      ),
    );
  return feedback[0] || null;
};
