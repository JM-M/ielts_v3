"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { Question } from "@/modules/test/types";
import { useAnswerHelpers } from "../../../hooks/use-answers";
import { ContentRenderer } from "./content-renderer";
import { Numbering } from "./numbering";

export const TrueFalseQuestion = ({ question }: { question: Question }) => {
  const { setSimpleAnswer, getSimpleAnswer } = useAnswerHelpers();

  // Get the current answer for this question
  const selectedOption = getSimpleAnswer(question.id, question.start) || "";

  const options = [
    { value: "true", label: "TRUE" },
    { value: "false", label: "FALSE" },
    { value: "not-given", label: "NOT GIVEN" },
  ];

  const { start, end, contentJSONstring } = question;

  const handleOptionChange = (value: string) => {
    setSimpleAnswer(question.id, start, value, "true_false");
  };

  return (
    <div>
      <div>
        <Numbering start={start} end={end} />
        <ContentRenderer contentJSONstring={contentJSONstring} />
      </div>
      <RadioGroup
        value={selectedOption}
        onValueChange={handleOptionChange}
        id={question.id}
      >
        <ul className="mt-3 space-y-3">
          {options.map((option) => {
            const isSelected = selectedOption === option.value;
            const optionId = `${question.id}-${option.value}`;
            return (
              <li
                key={option.value}
                className={cn(
                  "flex items-center justify-between gap-x-2 rounded-lg border p-2",
                  isSelected && "border-primary",
                )}
                onClick={() => handleOptionChange(option.value)}
              >
                <Label htmlFor={optionId} className="block w-full font-normal">
                  {option.label}
                </Label>
                <RadioGroupItem value={option.value} id={optionId} />
              </li>
            );
          })}
        </ul>
      </RadioGroup>
    </div>
  );
};
