"use client";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { NodeViewWrapper } from "@tiptap/react";
import { ExtensionContext, NodeComponentProps } from "../../types";

interface BlankComponentProps extends NodeComponentProps {
  context?: ExtensionContext;
}

export const BlankComponent = ({
  node,
  context,
  selected,
}: BlankComponentProps) => {
  const questionNumber = node.attrs.questionNumber || 1;
  const placeholder = node.attrs.placeholder || `${questionNumber}.`;

  const mode = context?.mode || "edit";
  const currentAnswer =
    context?.getAnswer?.(context.questionId || "", questionNumber)?.value || "";
  const isActive = selected;
  const isTestMode = mode === "test";
  const isEditMode = mode === "edit";

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (
      (isTestMode || isEditMode) &&
      context?.setAnswer &&
      context.questionId
    ) {
      context.setAnswer(context.questionId, questionNumber, e.target.value);
    }
  };

  const focusQuestionNumber = () => {
    if (context?.onQuestionFocus) {
      context.onQuestionFocus(questionNumber);
    }
  };

  const isCorrect = context?.isAnswerCorrect?.(
    context.questionId || "",
    questionNumber,
  );
  const showCorrectAnswer = !isTestMode && !isEditMode && !isCorrect;
  const answerKey = context?.getAnswerKey?.(
    context.questionId || "",
    questionNumber,
  );

  return (
    <NodeViewWrapper className="inline-block">
      <span
        className={cn(
          "my-0.5 inline-flex h-fit w-max items-center gap-2 rounded-lg border-2 px-2",
          {
            "border-primary ring-primary/20 ring-2": isActive || selected,
            "border-gray-300": !isActive && !selected,
            "cursor-pointer": !isTestMode && !isEditMode,
          },
        )}
        onClick={focusQuestionNumber}
      >
        <Input
          className={cn(
            "inline-block h-7 border-none p-0 text-center outline-none placeholder:font-semibold",
            {
              "cursor-pointer": !isTestMode && !isEditMode,
              "min-w-[100px]": isTestMode || isEditMode,
              "text-red-600 line-through decoration-red-600/50":
                showCorrectAnswer,
            },
          )}
          placeholder={placeholder}
          value={currentAnswer}
          onChange={handleValueChange}
          readOnly={!isTestMode && !isEditMode}
          autoGrow
          disableFocusRing={!isTestMode && !isEditMode}
        />
        {showCorrectAnswer &&
          answerKey?.correctAnswers.map((answer: string) => (
            <span key={answer} className="text-green-800">
              {answer}
            </span>
          ))}
      </span>
    </NodeViewWrapper>
  );
};
