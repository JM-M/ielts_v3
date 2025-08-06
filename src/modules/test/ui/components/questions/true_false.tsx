"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Numbering } from "./numbering";

export const TrueFalseQuestion = () => {
  const [selectedOption, setSelectedOption] = useState<string>("");

  const options = [
    { value: "true", label: "TRUE" },
    { value: "false", label: "FALSE" },
    { value: "not-given", label: "NOT GIVEN" },
  ];

  return (
    <div>
      <p>
        <Numbering /> Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Quisquam, quos.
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
