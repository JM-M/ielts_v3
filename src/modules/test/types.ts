export type ComponentName = "listening" | "reading" | "writing" | "speaking";

export interface Test {
  id: string;
  name: string;
  type: ComponentName | "full_test";
  questions: Question[];
  groups: QuestionGroup[];
  passages: Passage[];
}

export interface Passage {
  id: string;
  part: string;
  title?: string;
  content: string;
}

export interface TestComponent {
  name: string;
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
export type QuestionType =
  | "yes_no"
  | "true_false"
  | "single_mcq"
  | "multiple_mcq"
  | "completion"
  | "matching"
  | "completion"
  | "flow_chart"
  | "diagram"
  | "short_answer"
  | "academic_writing_1"
  | "academic_writing_2";

export interface Question {
  id: string;
  component: ComponentName;
  part: string;
  groupId: string;
  text: string;
  options?: Option[];
  start: number;
  end: number;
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
