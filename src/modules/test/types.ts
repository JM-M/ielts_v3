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
  contentJSONstring: string;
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

export interface Answer {
  questionId: string;
  questionNumber: number; // The specific question number (1-10 for a range)
  value: string | string[]; // Single value or array for multiple_mcq
  type: QuestionType;
}

// Helper types for content handling
export type ContentType = "rich_text" | "simple_text";

export interface QuestionContent {
  type: ContentType;
  content: string; // JSON string for rich text, plain text for simple text
}

// Utility function to create simple text content
export const createSimpleTextContent = (text: string): string => {
  return JSON.stringify({
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [{ type: "text", text }],
      },
    ],
  });
};

// Utility function to parse content safely
export const parseQuestionContent = (
  contentJSONstring: string,
): { text: string; isRichText: boolean } => {
  try {
    const parsed = JSON.parse(contentJSONstring);
    // Check if it's a TipTap document structure
    if (parsed.type === "doc" && Array.isArray(parsed.content)) {
      // Extract plain text from TipTap JSON
      const extractText = (node: any): string => {
        if (node.type === "text") return node.text || "";
        if (node.content && Array.isArray(node.content)) {
          return node.content.map(extractText).join("");
        }
        return "";
      };

      const text = extractText(parsed);
      return { text, isRichText: true };
    }
    // Fallback for plain text
    return { text: contentJSONstring, isRichText: false };
  } catch {
    // If JSON parsing fails, treat as plain text
    return { text: contentJSONstring, isRichText: false };
  }
};
