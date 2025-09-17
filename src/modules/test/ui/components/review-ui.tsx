import { SplitTestUI } from "@/components/shared/split-test-ui";
import { useTest } from "../../hooks/use-test";
import { ListeningPlayback } from "./listening-playback";
import { QuestionGroup } from "./question-group";
import { ReadingPassage } from "./reading-passage";
import { SpeakingFeedback } from "./speaking-feedback";
import { SpeakingPlayback } from "./speaking-playback";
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
    leftPanel = <ReadingPassage />;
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
        <SplitTestUI
          leftPanel={leftPanel}
          rightPanel={rightPanel}
          classNames={{ container: "md:max-h-[calc(100vh-158px)]" }}
        />
      </div>
    </div>
  );
};
