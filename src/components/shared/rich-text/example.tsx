"use client";

import { JSONContent } from "@tiptap/core";
import { useState } from "react";
import { RichTextEditor, RichTextViewer } from "./index";
import { ExtensionContext } from "./types";

// Example usage of the rich text components
export const RichTextExample = () => {
  const [content, setContent] = useState<JSONContent>({
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "This is a sample paragraph with some ",
          },
          {
            type: "text",
            marks: [{ type: "bold" }],
            text: "bold text",
          },
          {
            type: "text",
            text: " and a blank: ",
          },
          {
            type: "blank",
            attrs: { questionNumber: 1 },
          },
        ],
      },
    ],
  });

  const [mode, setMode] = useState<"edit" | "test" | "review">("edit");

  // Example context for test/review modes
  const context: ExtensionContext = {
    mode,
    questionId: "example-question-1",
    onQuestionFocus: (questionNumber) => {
      console.log("Focused question:", questionNumber);
    },
    getAnswer: (questionId, questionNumber) => {
      // Return mock answer data
      return { value: questionNumber === 1 ? "example answer" : "" };
    },
    setAnswer: (questionId, questionNumber, value) => {
      console.log("Set answer:", { questionId, questionNumber, value });
    },
    isAnswerCorrect: (questionId, questionNumber) => {
      // Mock correct answer check
      return questionNumber === 1;
    },
    getAnswerKey: (questionId, questionNumber) => {
      // Mock answer key
      return { correctAnswers: ["correct answer"] };
    },
  };

  const handleContentUpdate = (newContent: JSONContent) => {
    setContent(newContent);
    console.log("Content updated:", newContent);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4">
      <div>
        <h1 className="mb-4 text-2xl font-bold">
          Rich Text Components Example
        </h1>

        {/* Mode selector */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium">Mode:</label>
          <select
            value={mode}
            onChange={(e) =>
              setMode(e.target.value as "edit" | "test" | "review")
            }
            className="rounded border border-gray-300 px-3 py-1"
          >
            <option value="edit">Edit Mode</option>
            <option value="test">Test Mode</option>
            <option value="review">Review Mode</option>
          </select>
        </div>
      </div>

      {mode === "edit" ? (
        <div>
          <h2 className="mb-2 text-xl font-semibold">
            Editable Rich Text Editor
          </h2>
          <RichTextEditor
            content={content}
            onUpdate={handleContentUpdate}
            editable={true}
            placeholder="Start writing your content..."
            className="min-h-[300px]"
            context={context}
          />
        </div>
      ) : (
        <div>
          <h2 className="mb-2 text-xl font-semibold">
            Rich Text Viewer ({mode} mode)
          </h2>
          <RichTextViewer
            content={content}
            className="rounded-lg border border-gray-200 p-4"
            context={context}
            questionStart={1}
          />
        </div>
      )}

      {/* Display the JSON content for debugging */}
      <details className="mt-4">
        <summary className="cursor-pointer font-medium">
          View JSON Content
        </summary>
        <pre className="mt-2 overflow-auto rounded bg-gray-100 p-4 text-sm">
          {JSON.stringify(content, null, 2)}
        </pre>
      </details>
    </div>
  );
};
