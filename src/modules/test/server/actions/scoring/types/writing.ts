// UI-specific types for the writing feedback components
export interface WritingFeedbackData {
  chartData: Array<{ criteria: string; score: number }>;
  overallScore: number;
  criteria: {
    taskAchievement: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
    coherenceAndCohesion: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
    lexicalResource: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
    grammaticalRangeAndAccuracy: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
  };
  overallComments: string;
  recommendations: string[];
  wordCount: number;
}

// Parameters for scoring a single writing response
export interface ScoreWritingResponseParams {
  testSessionId: string;
  answer: {
    questionId: string;
    value: string;
  };
  question: {
    contentJSONString: string;
  };
  questionGroup?: {
    image?: string | null;
  };
}

// Parameters for scoring multiple writing responses
export interface ScoreWritingParams {
  testSessionId: string;
  answers: Array<{
    questionId: string;
    value: string;
  }>;
}

// Result of scoring writing responses
export interface WritingScoreResult {
  writingScore: number;
  speakingScore: number;
  detailedScores: any[];
  uiFeedback: WritingFeedbackData[];
}
