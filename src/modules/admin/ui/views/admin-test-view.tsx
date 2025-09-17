"use client";

import { TestEditorPagination } from "../components/test-editor-pagination";
import { TestEditorUI } from "../components/test-editor-ui";

export const AdminTestView = ({ testId }: { testId: string }) => {
  return (
    <div className="relative flex min-h-screen flex-col space-y-4 p-4">
      <h2 className="text-2xl font-semibold">Test {testId}</h2>
      <TestEditorUI />
      <div className="mt-auto">
        <TestEditorPagination />
      </div>
    </div>
  );
};
