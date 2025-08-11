import { useTest } from "../../hooks/use-test";
import { ListeningReview } from "./listening-review";
import { QuestionGroup } from "./question-group";
import { SplitTestUI } from "./split-test-ui";
import { TestUIHeader } from "./test-ui-header";
import { WritingFeedback } from "./writing-feedback";
import { WritingReview } from "./writing-review";

export const ReviewUI = () => {
  const { component } = useTest();

  let leftPanel, rightPanel;

  if (component === "listening") {
    leftPanel = <ListeningReview />;
    rightPanel = <QuestionGroup />;
  }

  if (component === "writing") {
    leftPanel = <WritingReview />;
    rightPanel = <WritingFeedback />;
  }

  return (
    <div className="flex flex-1 flex-col">
      <TestUIHeader />
      <div className="flex flex-1 flex-col px-4">
        <SplitTestUI leftPanel={leftPanel} rightPanel={rightPanel} />
      </div>
    </div>
  );
};
