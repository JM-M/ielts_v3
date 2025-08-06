export type ComponentName = "listening" | "reading" | "writing" | "speaking";

export interface Test {
  id: string;
  name: string;
  type: ComponentName | "full_test";
  questions: Question[];
  groups: QuestionGroup[];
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

export interface QuestionGroup {
  id: string;
  component: ComponentName;
  type: QuestionType;
  title?: string;
  image?: string;
  instructions: string;
  matchOptions: Option[];
  start: number;
  end: number;
}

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
  | "short_answer";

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
