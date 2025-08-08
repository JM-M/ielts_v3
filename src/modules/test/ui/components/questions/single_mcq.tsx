"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { useAnswerHelpers } from "../../../hooks/use-answers";
import { Question } from "../../../types";
import { ContentRenderer } from "./content-renderer";
import { Numbering } from "./numbering";

interface SingleMCQProps {
  question: Question;
}

export const SingleMCQQuestion = ({ question }: SingleMCQProps) => {
  const { id, contentJSONstring, options = [], start, end } = question;
  const { setSimpleAnswer, getSimpleAnswer } = useAnswerHelpers();

  // Get the current answer for this question
  const selectedOption = getSimpleAnswer(id, start) || "";

  const handleOptionChange = (value: string) => {
    setSimpleAnswer(id, start, value, "single_mcq");
  };

  return (
    <div>
      <div>
        <Numbering start={start} end={end} />
        <ContentRenderer contentJSONstring={contentJSONstring} />
      </div>
      <RadioGroup value={selectedOption} onValueChange={handleOptionChange}>
        <ul className="mt-3 space-y-3">
          {options.map((option) => {
            const isSelected = selectedOption === option.value;
            const uniqueId = `${id}_${option.value}`;
            return (
              <li
                key={option.value}
                className={cn(
                  "flex items-center justify-between gap-x-2 rounded-lg border p-2",
                  isSelected && "border-primary",
                )}
                onClick={() => handleOptionChange(option.value)}
              >
                <Label htmlFor={uniqueId} className="block w-full font-normal">
                  {option.text}
                </Label>
                <RadioGroupItem value={option.value} id={uniqueId} />
              </li>
            );
          })}
        </ul>
      </RadioGroup>
    </div>
  );
};
