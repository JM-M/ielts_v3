"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTest } from "@/modules/test/hooks/use-test";
import { Question } from "@/modules/test/types";
import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { useAnswerHelpers } from "../../../../../hooks/use-answers";
import { useQuestionContext } from "../../../../../hooks/use-question-context";

interface NodeProps {
  node: {
    attrs: {
      questionNumber?: number;
    };
  };
}

export const TestSelectComponent = ({
  node,
  question,
  questionNumber,
  currentAnswer,
  setCompletionAnswer,
}: {
  node: NodeProps["node"];
  question: Question;
  questionNumber: number;
  currentAnswer: string;
  setCompletionAnswer: (
    questionId: string,
    questionNumber: number,
    value: string,
  ) => void;
}) => {
  const handleValueChange = (value: string) => {
    setCompletionAnswer(question.id, questionNumber, value);
  };

  return (
    <Select value={currentAnswer || ""} onValueChange={handleValueChange}>
      <SelectTrigger className="my-0.5 inline-flex !h-7">
        <SelectValue
          placeholder={<span className="font-semibold">{questionNumber}.</span>}
        />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1">1</SelectItem>
        <SelectItem value="2">2</SelectItem>
        <SelectItem value="3">3</SelectItem>
      </SelectContent>
    </Select>
  );
};

export const ReviewSelectComponent = ({
  node,
  questionNumber,
  currentAnswer,
}: {
  node: NodeProps["node"];
  questionNumber: number;
  currentAnswer: string;
}) => {
  return (
    <Select value={currentAnswer} disabled>
      <SelectTrigger className="my-0.5 inline-flex !h-7">
        <SelectValue
          placeholder={<span className="font-semibold">{questionNumber}.</span>}
        />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1">1</SelectItem>
        <SelectItem value="2">2</SelectItem>
        <SelectItem value="3">3</SelectItem>
      </SelectContent>
    </Select>
  );
};

export const SelectComponent = ({ node }: NodeProps) => {
  const { mode } = useTest();
  const { question } = useQuestionContext();
  const { getCompletionAnswer, setCompletionAnswer } = useAnswerHelpers();
  const questionNumber = node.attrs.questionNumber || 1;

  const currentAnswer = getCompletionAnswer(question.id, questionNumber);

  if (mode === "test") {
    return (
      <TestSelectComponent
        node={node}
        question={question}
        questionNumber={questionNumber}
        currentAnswer={currentAnswer || ""}
        setCompletionAnswer={setCompletionAnswer}
      />
    );
  }
  return (
    <ReviewSelectComponent
      node={node}
      questionNumber={questionNumber}
      currentAnswer={currentAnswer || ""}
    />
  );
};

export const SelectExtension = Node.create({
  name: "select",
  group: "inline",
  inline: true,
  atom: true,
  addAttributes() {
    return {
      questionNumber: {
        default: 1,
      },
    };
  },
  addNodeView() {
    return ReactNodeViewRenderer(SelectComponent);
  },
});
