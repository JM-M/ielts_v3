"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Numbering } from "./numbering";

interface MCQOption {
  value: string;
  label: string;
}

interface SingleMCQProps {
  question?: string;
  options?: MCQOption[];
}

export const SingleMCQ = ({
  question = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
  options = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
    { value: "c", label: "Option C" },
    { value: "d", label: "Option D" },
  ],
}: SingleMCQProps) => {
  const [selectedOption, setSelectedOption] = useState<string>("");

  return (
    <div>
      <p>
        <Numbering /> {question}
      </p>
      <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
        <ul className="mt-3 space-y-3">
          {options.map((option) => {
            const isSelected = selectedOption === option.value;
            return (
              <li
                key={option.value}
                className={cn(
                  "flex items-center justify-between gap-x-2 rounded-lg border p-2",
                  isSelected && "border-primary",
                )}
                onClick={() => setSelectedOption(option.value)}
              >
                <Label
                  htmlFor={option.value}
                  className="block w-full font-normal"
                >
                  {option.label}
                </Label>
                <RadioGroupItem value={option.value} id={option.value} />
              </li>
            );
          })}
        </ul>
      </RadioGroup>
    </div>
  );
};
