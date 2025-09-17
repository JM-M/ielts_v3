"use client";

import { TestEditorHeader } from "../components/test-editor-header";
import { TestEditorPagination } from "../components/test-editor-pagination";
import { TestEditorUI } from "../components/test-editor-ui";

export const AdminTestView = ({ testId }: { testId: string }) => {
  return (
    <div className="relative flex min-h-screen flex-col space-y-4 p-4">
      <TestEditorHeader />
      <div className="flex flex-1 flex-col">
        <TestEditorUI />
      </div>
      <div className="mt-auto">
        <TestEditorPagination />
      </div>
    </div>
  );
};
