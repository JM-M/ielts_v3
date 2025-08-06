"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Numbering } from "./numbering";

interface MCQOption {
  value: string;
  label: string;
}

interface MultipleMCQProps {
  question?: string;
  options?: MCQOption[];
}

export const MultipleMCQ = ({
  question = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.",
  options = [
    { value: "a", label: "Option A" },
    { value: "b", label: "Option B" },
    { value: "c", label: "Option C" },
    { value: "d", label: "Option D" },
  ],
}: MultipleMCQProps) => {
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
        <Numbering /> {question}
      </p>
      <ul className="mt-3 space-y-3">
        {options.map((option) => {
          const isSelected = selectedOptions.includes(option.value);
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
                htmlFor={option.value}
                className="block w-full cursor-pointer font-normal"
              >
                {option.label}
              </Label>
              <Checkbox
                id={option.value}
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
