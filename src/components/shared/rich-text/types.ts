import { JSONContent } from "@tiptap/core";

export interface RichTextEditorProps {
  content: JSONContent;
  className?: string;
  onUpdate?: (content: JSONContent) => void;
  editable?: boolean;
  placeholder?: string;
  highlights?: Array<{
    startPos: number;
    endPos: number;
    nodePath: number[];
  }>;
}

export interface NodeComponentProps {
  node: {
    attrs: {
      questionNumber?: number;
      [key: string]: any;
    };
  };
  updateAttributes?: (attrs: any) => void;
  selected?: boolean;
}

export interface ExtensionContext {
  mode?: "test" | "review" | "edit";
  onQuestionFocus?: (questionNumber: number) => void;
  getAnswer?: (questionId: string, questionNumber: number) => any;
  setAnswer?: (
    questionId: string,
    questionNumber: number,
    value: string,
  ) => void;
  isAnswerCorrect?: (questionId: string, questionNumber: number) => boolean;
  getAnswerKey?: (questionId: string, questionNumber: number) => any;
  questionId?: string;
}
