"use client";

import { cn } from "@/lib/utils";
import { QuestionType } from "@/modules/test/types";
import { useState } from "react";
import { QuestionEditor } from "./question-editor";
import { QuestionGroupEditorHeader } from "./question-group-editor-header";

export const QuestionGroupEditor = () => {
  const [selectedQuestionType, setSelectedQuestionType] =
    useState<QuestionType>("completion");

  const handleQuestionTypeChange = (value: QuestionType) => {
    setSelectedQuestionType(value);
  };

  const isGrid = true;

  return (
    <div className="relative space-y-6">
      <QuestionGroupEditorHeader
        questionType={selectedQuestionType}
        onQuestionTypeChange={handleQuestionTypeChange}
      />
      <div className="@container">
        <div
          className={cn("gap-x-6 gap-y-8", {
            "grid @md:grid-cols-1 @lg:grid-cols-2": isGrid,
            "flex flex-col": !isGrid,
          })}
        >
          <QuestionEditor type={selectedQuestionType} />
        </div>
      </div>
    </div>
  );
};
