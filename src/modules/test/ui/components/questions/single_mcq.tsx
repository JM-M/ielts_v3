"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Question } from "../../../types";
import { Numbering } from "./numbering";

interface SingleMCQProps {
  question: Question;
}

export const SingleMCQQuestion = ({ question }: SingleMCQProps) => {
  const { id, text, options = [], start, end } = question;
  const [selectedOption, setSelectedOption] = useState<string>("");

  return (
    <div>
      <p>
        <Numbering start={start} end={end} /> {text}
      </p>
      <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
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
                onClick={() => setSelectedOption(option.value)}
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
