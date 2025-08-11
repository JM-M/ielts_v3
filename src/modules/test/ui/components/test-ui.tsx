import { ReadingPassage } from "@/modules/reading/ui/components/reading-passage";
import { useTest } from "../../hooks/use-test";
import { Instruction } from "./instruction";
import { QuestionGroup } from "./question-group";
import { SpeakingExaminer } from "./speaking-examiner";
import { SpeakingRecorder } from "./speaking-recorder";
import { SplitTestUI } from "./split-test-ui";
import { TestUIHeader } from "./test-ui-header";
import { WritingTextarea } from "./writing-textarea";

export const TestUI = () => {
  const { component } = useTest();

  let content = (
    <>
      <Instruction />
      <QuestionGroup />
    </>
  );

  if (component !== "listening") {
    let leftPanel, rightPanel;

    if (component === "reading") {
      leftPanel = <ReadingPassage />;
      rightPanel = (
        <>
          <Instruction />
          <QuestionGroup />
        </>
      );
    }

    if (component === "writing") {
      leftPanel = <QuestionGroup />;
      rightPanel = <WritingTextarea />;
    }

    if (component === "speaking") {
      leftPanel = <SpeakingExaminer />;
      rightPanel = <SpeakingRecorder />;
    }

    content = <SplitTestUI leftPanel={leftPanel} rightPanel={rightPanel} />;
  }

  return (
    <div className="flex flex-1 flex-col">
      <TestUIHeader />
      <div className="flex flex-1 flex-col px-4">{content}</div>
    </div>
  );
};
