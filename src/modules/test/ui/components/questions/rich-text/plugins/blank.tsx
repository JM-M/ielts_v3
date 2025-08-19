"use client";

import { Input } from "@/components/ui/input";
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

export const TestBlankComponent = ({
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
  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCompletionAnswer(question.id, questionNumber, e.target.value);
  };

  return (
    <Input
      className="my-0.5 inline-block h-7 min-w-[100px] text-center placeholder:font-semibold"
      placeholder={`${questionNumber}.`}
      value={currentAnswer || ""}
      onChange={handleValueChange}
      autoGrow
    />
  );
};

export const ReviewBlankComponent = ({
  node,
  questionNumber,
  currentAnswer,
}: {
  node: NodeProps["node"];
  questionNumber: number;
  currentAnswer: string;
}) => {
  return (
    <Input
      className="my-0.5 inline-block h-7 min-w-[100px] text-center placeholder:font-semibold"
      placeholder={`${questionNumber}.`}
      value={currentAnswer}
      readOnly
      autoGrow
    />
  );
};

export const BlankComponent = ({ node }: NodeProps) => {
  const { mode } = useTest();
  const { question } = useQuestionContext();
  const { getCompletionAnswer, setCompletionAnswer } = useAnswerHelpers();
  const questionNumber = node.attrs.questionNumber || 1;

  const currentAnswer = getCompletionAnswer(question.id, questionNumber);

  if (mode === "test") {
    return (
      <TestBlankComponent
        node={node}
        question={question}
        questionNumber={questionNumber}
        currentAnswer={currentAnswer || ""}
        setCompletionAnswer={setCompletionAnswer}
      />
    );
  }
  return (
    <ReviewBlankComponent
      node={node}
      questionNumber={questionNumber}
      currentAnswer={currentAnswer || ""}
    />
  );
};

export const BlankExtension = Node.create({
  name: "blank",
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
    return ReactNodeViewRenderer(BlankComponent);
  },
});
