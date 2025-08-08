"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useAnswerHelpers } from "../../../hooks/use-answers";
import { Question } from "../../../types";
import { ContentRenderer } from "./content-renderer";
import { Numbering } from "./numbering";

interface MultipleMCQProps {
  question: Question;
}

export const MultipleMCQQuestion = ({ question }: MultipleMCQProps) => {
  const { id, contentJSONstring, options = [], start, end } = question;
  const { setMultipleMCQAnswer, getMultipleMCQAnswer } = useAnswerHelpers();

  // Get the current answer for this question
  const currentAnswer = getMultipleMCQAnswer(id, start);
  const selectedOptions = currentAnswer || [];

  const handleOptionToggle = (value: string) => {
    const newSelectedOptions = selectedOptions.includes(value)
      ? selectedOptions.filter((option) => option !== value)
      : [...selectedOptions, value];

    setMultipleMCQAnswer(id, start, newSelectedOptions);
  };

  return (
    <div>
      <div>
        <Numbering start={start} end={end} />
        <ContentRenderer contentJSONstring={contentJSONstring} />
      </div>
      <ul className="mt-3 space-y-3">
        {options.map((option) => {
          const isSelected = selectedOptions.includes(option.value);
          const uniqueId = `${id}_${option.value}`;
          return (
            <li
              key={option.value}
              className={cn(
                "flex items-center justify-between gap-x-2 rounded-lg border p-2",
                isSelected && "border-primary",
              )}
              onClick={() => handleOptionToggle(option.value)}
            >
              <Label
                htmlFor={uniqueId}
                className="pointer-events-none block w-full font-normal"
              >
                {option.text}
              </Label>
              <Checkbox
                id={uniqueId}
                checked={isSelected}
                onCheckedChange={() => handleOptionToggle(option.value)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
};
