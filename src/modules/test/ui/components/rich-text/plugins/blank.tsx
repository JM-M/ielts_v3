"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAnswerHelpers, useAnswers } from "@/modules/test/hooks/use-answers";
import { useQuestionContext } from "@/modules/test/hooks/use-question-context";
import { useTest } from "@/modules/test/hooks/use-test";
import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { CorrectnessIcon } from "../../correctness-icon";

interface NodeProps {
  node: {
    attrs: {
      questionNumber?: number;
    };
  };
}

export const BlankComponent = ({ node }: NodeProps) => {
  const {
    mode,
    questionNumber: currentQuestionNumber,
    setQuestionNumber,
  } = useTest();
  const { question } = useQuestionContext();
  const { getAnswer } = useAnswers();
  const { setCompletionAnswer, isAnswerCorrect } = useAnswerHelpers();

  const questionNumber = node.attrs.questionNumber || 1;
  const answer = getAnswer(question.id, questionNumber);

  const { value: currentAnswer } = answer || {};

  const isTestMode = mode === "test";
  const isActive = currentQuestionNumber === questionNumber;

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isTestMode) {
      setCompletionAnswer(question.id, questionNumber, e.target.value);
    }
  };

  const handleClick = () => {
    setQuestionNumber(questionNumber);
  };

  return (
    <span
      className={cn(
        "my-0.5 inline-flex h-fit w-max items-center gap-2 rounded-lg border-2",
        {
          "border-primary": isActive,
          "cursor-pointer": !isTestMode,
        },
      )}
      onClick={handleClick}
    >
      <Input
        className={cn(
          "inline-block h-7 border-none p-0 px-3 text-center outline-none placeholder:font-semibold",
          {
            "cursor-pointer": !isTestMode,
            "min-w-[100px]": isTestMode,
          },
        )}
        placeholder={`${questionNumber}.`}
        value={currentAnswer || ""}
        onChange={handleValueChange}
        readOnly={!isTestMode}
        autoGrow
        disableFocusRing={!isTestMode}
      />
      {!isTestMode && (
        <CorrectnessIcon
          className="mr-3 size-4"
          isCorrect={isAnswerCorrect(question.id, questionNumber)}
        />
      )}
    </span>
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
