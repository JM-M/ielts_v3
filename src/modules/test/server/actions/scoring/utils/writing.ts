import { WritingScore } from "../schemas/writing";
import { WritingFeedbackData } from "../types/writing";

// Helper function to transform WritingScore to UI format
export const transformToUIFeedback = (
  score: WritingScore,
): WritingFeedbackData => {
  return {
    chartData: score.chartData,
    overallScore: score.bandScore,
    criteria: {
      taskAchievement: {
        score: score.taskAchievement.score,
        comments: score.taskAchievement.comments,
        strengths: score.taskAchievement.strengths,
        weaknesses: score.taskAchievement.weaknesses,
      },
      coherenceAndCohesion: {
        score: score.coherenceAndCohesion.score,
        comments: score.coherenceAndCohesion.comments,
        strengths: score.coherenceAndCohesion.strengths,
        weaknesses: score.coherenceAndCohesion.weaknesses,
      },
      lexicalResource: {
        score: score.lexicalResource.score,
        comments: score.lexicalResource.comments,
        strengths: score.lexicalResource.strengths,
        weaknesses: score.lexicalResource.weaknesses,
      },
      grammaticalRangeAndAccuracy: {
        score: score.grammaticalRangeAndAccuracy.score,
        comments: score.grammaticalRangeAndAccuracy.comments,
        strengths: score.grammaticalRangeAndAccuracy.strengths,
        weaknesses: score.grammaticalRangeAndAccuracy.weaknesses,
      },
    },
    overallComments: score.overallComments,
    recommendations: score.recommendations,
    wordCount: score.wordCount,
  };
};
