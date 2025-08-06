import { Instruction } from "./instruction";
import { QuestionGroup } from "./question-group";
import { TestUIHeader } from "./test-ui-header";

export const TestUI = () => {
  return (
    <div className="p-4">
      {/* Test UI header */}
      <TestUIHeader />
      {/* Instruction */}
      <Instruction />
      {/* Questions */}
      <QuestionGroup />
    </div>
  );
};
