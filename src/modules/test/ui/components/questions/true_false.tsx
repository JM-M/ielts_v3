"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { Question } from "@/modules/test/types";
import { useState } from "react";
import { Numbering } from "./numbering";

export const TrueFalseQuestion = ({ question }: { question: Question }) => {
  const [selectedOption, setSelectedOption] = useState<string>("");

  const options = [
    { value: "true", label: "TRUE" },
    { value: "false", label: "FALSE" },
    { value: "not-given", label: "NOT GIVEN" },
  ];

  const { start, end } = question;

  return (
    <div>
      <p>
        <Numbering start={start} end={end} /> {question.text}
      </p>
      <RadioGroup
        value={selectedOption}
        onValueChange={setSelectedOption}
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
                onClick={() => setSelectedOption(option.value)}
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
