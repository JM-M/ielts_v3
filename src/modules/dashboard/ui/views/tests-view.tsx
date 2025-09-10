"use client";

import { TestsFilter } from "../components/tests-filter";
import { TestsGrid } from "../components/tests-grid";

export const TestsView = () => {
  return (
    <div className="h-fit space-y-3 p-5">
      <TestsFilter />
      <TestsGrid />
    </div>
  );
};
