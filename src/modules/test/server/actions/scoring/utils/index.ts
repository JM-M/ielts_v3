import { TestScoreResult } from "@/modules/test/types";
import { calculateComponentScore } from "@/modules/test/utils/scoring";

/**
 * Separates answers and answer keys by component type
 */
export const separateByComponent = (
  answersWithComponent: any[],
  answerKeysWithComponent: any[],
) => {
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

  const writingAnswers = answersWithComponent.filter(
    (answer) => answer.component === "writing",
  );

  const speakingAnswers = answersWithComponent.filter(
    (answer) => answer.component === "speaking",
  );

  return {
    readingAnswers,
    listeningAnswers,
    readingAnswerKeys,
    listeningAnswerKeys,
    writingAnswers,
    speakingAnswers,
  };
};

/**
 * Calculates scores for reading and listening components
 */
export const scoreReadingAndListening = (
  readingAnswers: any[],
  listeningAnswers: any[],
  readingAnswerKeys: any[],
  listeningAnswerKeys: any[],
) => {
  const readingScore = calculateComponentScore(
    readingAnswers,
    readingAnswerKeys,
  );

  const listeningScore = calculateComponentScore(
    listeningAnswers,
    listeningAnswerKeys,
  );

  return { readingScore, listeningScore };
};

/**
 * Updates answers with isCorrect field based on scoring results
 */
export const updateAnswersWithIsCorrect = (
  readingScore: any,
  listeningScore: any,
  answersWithComponent: any[],
) => {
  return [...readingScore.scoredAnswers, ...listeningScore.scoredAnswers]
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
};

/**
 * Calculates the overall band score from component scores
 */
export const calculateOverallBandScore = (
  readingScore: any,
  listeningScore: any,
) => {
  const rawAverageBandScore =
    (readingScore.bandScore + listeningScore.bandScore) / 2;
  return Math.round(rawAverageBandScore * 2) / 2;
};

/**
 * Builds the final test score result object
 */
export const buildTestScoreResult = (
  readingScore: any,
  listeningScore: any,
  overallBandScore: number,
): TestScoreResult => {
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
