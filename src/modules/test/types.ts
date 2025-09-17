import {
  COMPONENT_NAMES,
  IELTS_TYPES,
  LISTENING_PARTS,
  QUESTION_TYPES,
  READING_PARTS,
  SPEAKING_PARTS,
  WRITING_TYPES,
} from "./constants";

export type ReadingPart = (typeof READING_PARTS)[number];

export type ListeningPart = (typeof LISTENING_PARTS)[number];

export type WritingType = (typeof WRITING_TYPES)[number];

export type SpeakingPart = (typeof SPEAKING_PARTS)[number];

export type IELTSType = (typeof IELTS_TYPES)[number];

export type ComponentName = (typeof COMPONENT_NAMES)[number];

export type TestType = ComponentName | "full_test";

export interface Test {
  id: string;
  name: string;
  // Add examType: ''
  type: TestType; // Remove
  questions: Question[];
  groups: QuestionGroup[];
  recordings: Recording[];
  passages: Passage[];
  passageHighlights: PassageHighlight[];
  allotedTimeSeconds: AllotedTimeSeconds;
}

export interface PassageHighlight {
  id: string;
  questionId: string;
  questionNumber: number;
  passageId: string;
  startPos: number;
  endPos: number;
  nodePath: number[];
}

// Database schema types
export interface AllotedTimeSeconds {
  listening: number;
  reading: number;
  writing: number;
}

export type TestStatus = "not_started" | "in_progress" | "finished";

export interface Passage {
  id: string;
  part: string;
  title?: string;
  contentJSONString: string;
}

export interface Recording {
  id: string;
  part: string;
  audioUrl: string;
}

export interface TestComponent {
  name: ComponentName;
  parts: TestPart[];
  start: number;
  end: number;
}

export interface TestPart {
  name: string;
  groups: QuestionGroup[];
  questions: Question[];
  start: number;
  end: number;
}

export interface Instruction {
  text?: string;
  completionType: CompletionType;
  completionValueType: CompletionValueType;
}

export interface QuestionGroup {
  id: string;
  component: ComponentName;
  type: QuestionType;
  part: string;
  title?: string;
  image?: string;
  instruction?: Instruction;
  matchOptions: Option[];
  start: number;
  end: number;
  questions?: Question[];
}

export type QuestionGroupWithQuestions = QuestionGroup & {
  questions: Question[];
};

// Question
export type QuestionType = (typeof QUESTION_TYPES)[number];

export interface Question {
  id: string;
  component: ComponentName;
  groupId: string;
  contentJSONString: string;
  options?: Option[];
  start: number;
  end: number;
  // Add audio support for speaking questions
  audioUrl?: string;
}

export interface Option {
  id: string;
  text: string;
  value: string;
}

// Navigation
export interface TestNavigation {
  currentQuestionId: string;
  currentComponent: ComponentName;
  currentPart: number;
  currentGroupId: string;
}

export type CompletionType = "notes" | "table" | "summary" | "sentences";

export type CompletionValueType =
  | "one_word"
  | "one_word_and_or_number"
  | "no_more_than_two_words"
  | "no_more_than_two_words_and_or_number";

export interface Answer {
  questionId: string;
  questionNumber: number; // The specific question number (1-10 for a range)
  value: string | string[]; // Single value or array for multiple_mcq
  type: QuestionType;
  isCorrect?: boolean;
  audioUrl?: string; // Add audio URL field for speaking responses
}

export interface AnswerKey {
  id: string;
  testId: string;
  questionId: string;
  questionNumber: number;
  correctAnswers: string[]; // Always an array for consistency
  type: QuestionType;
}

// Helper types for content handling
export type ContentType = "rich_text" | "simple_text";

export interface QuestionContent {
  type: ContentType;
  content: string; // JSON string for rich text, plain text for simple text
}

export type SpeakingPhase = "examiner" | "user";

export interface ComponentQuestionNumber {
  number: number;
  questionId: string;
  groupId: string;
  part: string;
}

// Scoring result types
export interface ScoredAnswer {
  id: string;
  testId: string;
  questionId: string;
  questionNumber: number;
  value: string | string[];
  type: QuestionType;
  component?: string;
  correct: boolean;
  score: number;
  audioUrl?: string; // Add audio URL field for speaking responses
  createdAt: Date;
  updatedAt: Date;
}

export interface ComponentScore {
  totalScore: number;
  totalQuestions: number;
  scoredAnswers: ScoredAnswer[];
  bandScore: number;
}

export interface TestScoreResult {
  reading: ComponentScore;
  listening: ComponentScore;
  overall: ComponentScore;
}

export type Mode = "test" | "review";

// Transcript types
export interface TranscriptWord {
  text: string;
  start_time: number;
  end_time: number;
}

export interface TranscriptSpeaker {
  id: string;
  name: string;
}

export interface TranscriptSegment {
  text: string;
  start_time: number;
  end_time: number;
  speaker: TranscriptSpeaker;
  words: TranscriptWord[];
}

export interface Transcript {
  language_code: string | null;
  segments: TranscriptSegment[];
}

export interface TranscriptHighlight {
  id: string;
  start_time: number;
  end_time: number;
  questionId: string;
  questionNumber: number;
  recordingId: string;
  testId: string;
}

// Writing Feedback types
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

export interface WritingFeedback {
  id: string;
  testSessionId: string;
  questionId: string;
  overallScore: string;
  wordCount: number;
  taskAchievementScore: string;
  coherenceCohesionScore: string;
  lexicalResourceScore: string;
  grammaticalRangeScore: string;
  feedbackData: WritingFeedbackData;
  chartData: Array<{ criteria: string; score: number }>;
  llmModel: string;
  llmVersion: string | null;
  processingTimeMs: number | null;
  createdAt: Date;
  updatedAt: Date;
}
