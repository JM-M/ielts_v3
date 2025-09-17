"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { QUESTION_TYPES } from "@/modules/test/constants";
import { QuestionType } from "@/modules/test/types";

// Map question types to readable labels
const QUESTION_TYPE_LABELS: Record<string, string> = {
  yes_no: "Yes/No",
  true_false: "True/False",
  single_mcq: "Single Choice (MCQ)",
  multiple_mcq: "Multiple Choice (MCQ)",
  completion: "Completion",
  matching: "Matching",
  flow_chart: "Flow Chart",
  diagram: "Diagram",
  short_answer: "Short Answer",
  academic_writing_1: "Academic Writing Task 1",
  academic_writing_2: "Academic Writing Task 2",
  general_training_writing_1: "General Training Writing Task 1",
  speaking_part_1: "Speaking Part 1",
  speaking_part_2: "Speaking Part 2",
  speaking_part_3: "Speaking Part 3",
};

interface QuestionGroupEditorHeaderProps {
  questionType?: string;
  onQuestionTypeChange?: (value: QuestionType) => void;
}

export const QuestionGroupEditorHeader = ({
  questionType,
  onQuestionTypeChange,
}: QuestionGroupEditorHeaderProps) => {
  return (
    <div className="sticky top-0 z-[1] flex items-center gap-4">
      <div className="ml-auto flex w-fit items-center gap-2">
        <Select value={questionType} onValueChange={onQuestionTypeChange}>
          <SelectTrigger id="question-type">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            {QUESTION_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {QUESTION_TYPE_LABELS[type] || type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
