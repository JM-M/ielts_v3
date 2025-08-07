import { useTest } from "../../hooks/use-test";
import { Instruction } from "./instruction";
import { QuestionGroup } from "./question-group";
import { SplitTestUI } from "./split-test-ui";
import { TestUIHeader } from "./test-ui-header";

export const TestUI = () => {
  const { component } = useTest();

  let mainContent = (
    <>
      <Instruction />
      <QuestionGroup />
    </>
  );

  if (component !== "listening") {
    mainContent = <SplitTestUI />;
  }

  return (
    <div className="flex flex-1 flex-col p-4">
      <TestUIHeader />
      {mainContent}
    </div>
  );
};
