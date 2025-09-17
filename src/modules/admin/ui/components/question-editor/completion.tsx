"use client";

import { RichTextEditor } from "@/components/shared/rich-text";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2 } from "lucide-react";

interface CompletionEditorProps {
  // Props will be added when functionality is implemented
}

export const CompletionEditor = ({}: CompletionEditorProps) => {
  // State and handlers will be implemented later
  const questionContent = "";
  const correctAnswers = [""]; // Array of correct answers for blanks
  const completionType = "notes"; // notes, table, summary, sentences
  const completionValueType = "one_word"; // one_word, one_word_and_or_number, no_more_than_two_words, no_more_than_two_words_and_or_number

  const completionTypes = [
    { value: "notes", label: "Notes" },
    { value: "table", label: "Table" },
    { value: "summary", label: "Summary" },
    { value: "sentences", label: "Sentences" },
  ];

  const valueTypes = [
    { value: "one_word", label: "One word" },
    { value: "one_word_and_or_number", label: "One word and/or number" },
    { value: "no_more_than_two_words", label: "No more than two words" },
    {
      value: "no_more_than_two_words_and_or_number",
      label: "No more than two words and/or number",
    },
  ];

  return (
    <div className="w-full space-y-4">
      {/* Completion Settings */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="completion-type" className="text-sm font-medium">
            Completion Type
          </Label>
          <Select value={completionType}>
            <SelectTrigger id="completion-type">
              <SelectValue placeholder="Select completion type" />
            </SelectTrigger>
            <SelectContent>
              {completionTypes.map((type, i) => (
                <SelectItem key={i} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="value-type" className="text-sm font-medium">
            Value Type
          </Label>
          <Select value={completionValueType}>
            <SelectTrigger id="value-type">
              <SelectValue placeholder="Select value type" />
            </SelectTrigger>
            <SelectContent>
              {valueTypes.map((type, i) => (
                <SelectItem key={i} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Question Content */}
      <div className="space-y-2">
        <Label htmlFor="question-content" className="text-sm font-medium">
          Question 1
        </Label>
        <RichTextEditor
          placeholder="Enter the question content..."
          content={{
            type: "doc",
            content: [
              {
                type: "paragraph",
                content: [],
              },
            ],
          }}
        />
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
