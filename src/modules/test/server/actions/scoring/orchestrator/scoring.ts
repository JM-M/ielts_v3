"use server";

import { TestScoreResult } from "../../../../types";
import {
  getAnswerKeysWithComponent,
  getAnswersWithComponent,
  getTestSession,
  saveTestResults,
  saveUpdatedAnswers,
} from "../database/scoring";
import { scoreWriting } from "../scoring/writing";
import {
  buildTestScoreResult,
  calculateOverallBandScore,
  scoreReadingAndListening,
  separateByComponent,
  updateAnswersWithIsCorrect,
} from "../utils/scoring";

// TODO: Optimize db calls, e.g. don't fetch or join questions multiple times.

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
