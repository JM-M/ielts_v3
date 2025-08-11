import { useTest } from "../../hooks/use-test";
import { ListeningPlayback } from "./listening-review";
import { QuestionGroup } from "./question-group";
import { ReviewReadingPassage } from "./review-reading-passage";
import { SpeakingFeedback } from "./speaking-feedback";
import { SpeakingPlayback } from "./speaking-playback";
import { SplitTestUI } from "./split-test-ui";
import { TestUIHeader } from "./test-ui-header";
import { WritingFeedback } from "./writing-feedback";
import { WritingReview } from "./writing-review";

export const ReviewUI = () => {
  const { component } = useTest();

  let leftPanel, rightPanel;

  if (component === "listening") {
    leftPanel = <ListeningPlayback />;
    rightPanel = <QuestionGroup />;
  }

  if (component === "reading") {
    leftPanel = <ReviewReadingPassage />;
    rightPanel = <QuestionGroup />;
  }

  if (component === "writing") {
    leftPanel = <WritingReview />;
    rightPanel = <WritingFeedback />;
  }

  if (component === "speaking") {
    leftPanel = <SpeakingPlayback />;
    rightPanel = <SpeakingFeedback />;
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
