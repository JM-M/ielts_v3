"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";

interface SingleMCQEditorProps {
  // Props will be added when functionality is implemented
}

export const SingleMCQEditor = ({}: SingleMCQEditorProps) => {
  // State and handlers will be implemented later
  const questionContent = "";
  const options = ["", "", "", ""]; // Fixed 4 options
  const correctAnswer = ""; // Will hold the selected option index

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
        <RadioGroup value={correctAnswer} className="space-y-3">
          {options.map((option, index) => (
            <div key={index} className="relative flex items-center gap-3">
              <Input
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                value={option}
                className="flex-1"
              />
              <div className="flex items-center space-x-2">
                <RadioGroupItem
                  value={index.toString()}
                  id={`option-${index}`}
                />
              </div>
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
