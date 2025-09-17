"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Trash2 } from "lucide-react";

interface MultipleMCQEditorProps {
  // Props will be added when functionality is implemented
}

export const MultipleMCQEditor = ({}: MultipleMCQEditorProps) => {
  // State and handlers will be implemented later
  const questionContent = "";
  const options = ["", "", "", ""]; // Fixed 4 options
  const correctAnswers: string[] = []; // Will hold array of selected option indices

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
        <Label className="text-sm font-medium">
          Options (Select multiple correct answers)
        </Label>
        <div className="space-y-3">
          {options.map((option, index) => (
            <div key={index} className="relative flex items-center gap-3">
              <Input
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                value={option}
                className="flex-1"
              />
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={`option-${index}`}
                  checked={correctAnswers.includes(index.toString())}
                />
                <Label
                  htmlFor={`option-${index}`}
                  className="text-muted-foreground text-sm"
                >
                  Correct
                </Label>
              </div>
            </div>
          ))}
        </div>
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
