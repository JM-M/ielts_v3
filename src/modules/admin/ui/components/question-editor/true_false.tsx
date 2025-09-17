"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";

interface TrueFalseEditorProps {
  // Props will be added when functionality is implemented
}

export const TrueFalseEditor = ({}: TrueFalseEditorProps) => {
  // State and handlers will be implemented later
  const questionContent = "";
  const correctAnswer = ""; // Will hold "true", "false", or "not-given"

  const options = [
    { value: "true", label: "TRUE" },
    { value: "false", label: "FALSE" },
    { value: "not-given", label: "NOT GIVEN" },
  ];

  return (
    <div className="w-full space-y-6">
      {/* Question Content */}
      <div className="space-y-2">
        <Label htmlFor="question-content" className="text-sm font-medium">
          Question 1
        </Label>
        <Textarea
          id="question-content"
          placeholder="Enter the question content here..."
          value={questionContent}
          className="min-h-20"
        />
      </div>

      {/* Options */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Correct Answer</Label>
        <RadioGroup value={correctAnswer} className="space-y-3">
          {options.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem
                value={option.value}
                id={`option-${option.value}`}
              />
              <Label
                htmlFor={`option-${option.value}`}
                className="text-sm font-normal"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end border-t pt-4">
        <Button variant="outline" size="icon" className="text-destructive">
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  );
};
