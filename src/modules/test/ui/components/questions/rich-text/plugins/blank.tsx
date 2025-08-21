"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useAnswerHelpers, useAnswers } from "@/modules/test/hooks/use-answers";
import { useQuestionContext } from "@/modules/test/hooks/use-question-context";
import { useTest } from "@/modules/test/hooks/use-test";
import { Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { CheckIcon, XIcon } from "lucide-react";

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
  const { setCompletionAnswer } = useAnswerHelpers();

  const questionNumber = node.attrs.questionNumber || 1;
  const answer = getAnswer(question.id, questionNumber);

  const { value: currentAnswer, isCorrect } = answer || {};

  const isTestMode = mode === "test";
  const isActive = currentQuestionNumber === questionNumber;

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isTestMode) {
      setCompletionAnswer(question.id, questionNumber, e.target.value);
    }
  };

  const handleFocus = () => {
    if (!isTestMode) {
      setQuestionNumber(questionNumber);
    }
  };

  const Icon = isCorrect ? CheckIcon : XIcon;

  return (
    <span
      className={cn(
        "my-0.5 inline-flex h-fit w-max items-center gap-2 rounded-lg border-2 px-3",
        {
          "border-primary": isActive,
        },
      )}
    >
      <Input
        className={cn(
          "inline-block h-7 border-none p-0 text-center outline-none placeholder:font-semibold",
          {
            "cursor-pointer": !isTestMode,
            "min-w-[100px]": isTestMode,
          },
        )}
        placeholder={`${questionNumber}.`}
        value={currentAnswer || ""}
        onChange={handleValueChange}
        onFocus={handleFocus}
        readOnly={!isTestMode}
        autoGrow
      />
      <Icon
        className={cn("size-4", {
          "text-green-500": isCorrect,
          "text-red-500": !isCorrect,
        })}
      />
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
