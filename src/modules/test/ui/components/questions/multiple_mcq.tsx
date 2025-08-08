"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Question } from "../../../types";
import { Numbering } from "./numbering";

interface MultipleMCQProps {
  question: Question;
}

export const MultipleMCQQuestion = ({ question }: MultipleMCQProps) => {
  const { id, text, options = [], start, end } = question;
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleOptionToggle = (value: string) => {
    setSelectedOptions((prev) =>
      prev.includes(value)
        ? prev.filter((option) => option !== value)
        : [...prev, value],
    );
  };

  return (
    <div>
      <p>
        <Numbering start={start} end={end} /> {text}
      </p>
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
              <Label htmlFor={uniqueId} className="block w-full font-normal">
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
