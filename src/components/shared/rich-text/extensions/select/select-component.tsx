"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NodeViewWrapper } from "@tiptap/react";
import { ExtensionContext, NodeComponentProps } from "../../types";

interface SelectComponentProps extends NodeComponentProps {
  context?: ExtensionContext;
}

export const SelectComponent = ({ node, context }: SelectComponentProps) => {
  const questionNumber = node.attrs.questionNumber || 1;
  const options = node.attrs.options || ["1", "2", "3"];
  const mode = context?.mode || "edit";
  const currentAnswer =
    context?.getAnswer?.(context.questionId || "", questionNumber)?.value || "";
  const isTestMode = mode === "test";
  const isEditMode = mode === "edit";

  const handleValueChange = (value: string) => {
    if (
      (isTestMode || isEditMode) &&
      context?.setAnswer &&
      context.questionId
    ) {
      context.setAnswer(context.questionId, questionNumber, value);
    }
  };

  const isDisabled = !isTestMode && !isEditMode;

  return (
    <NodeViewWrapper className="inline-block">
      <Select
        value={currentAnswer}
        onValueChange={handleValueChange}
        disabled={isDisabled}
      >
        <SelectTrigger className="my-0.5 inline-flex !h-7">
          <SelectValue
            placeholder={
              <span className="font-semibold">{questionNumber}.</span>
            }
          />
        </SelectTrigger>
        <SelectContent>
          {options.map((option: string) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </NodeViewWrapper>
  );
};
