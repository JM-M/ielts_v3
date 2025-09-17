"use client";

import { TestsFilter } from "@/modules/dashboard/ui/components/tests-filter";
import { AdminTests } from "../components/admin-tests";

export const AdminTestsView = () => {
  return (
    <div className="space-y-4 p-4">
      <h2 className="text-2xl font-semibold">Tests</h2>
      <TestsFilter />
      <AdminTests />
    </div>
  );
};
