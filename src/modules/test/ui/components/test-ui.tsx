import { SplitTestUI } from "@/components/shared/split-test-ui";
import { useTest } from "../../hooks/use-test";
import { Instruction } from "./instruction";
import { ListeningRecording } from "./listening-recording";
import { QuestionGroup } from "./question-group";
import { ReadingPassage } from "./reading-passage";
import { SpeakingExaminer } from "./speaking-examiner";
import { SpeakingRecorder } from "./speaking-recorder";
import { TestUIHeader } from "./test-ui-header";
import { WritingTextarea } from "./writing-textarea";

export const TestUI = () => {
  const { component } = useTest();

  let content = (
    <>
      <Instruction />
      <QuestionGroup />
      <ListeningRecording />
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
      leftPanel = (
        <div className="md:flex md:min-h-[calc(100vh-178px)] md:flex-col md:justify-center">
          <SpeakingExaminer />
        </div>
      );
      rightPanel = (
        <div className="md:flex md:min-h-[calc(100vh-178px)] md:flex-col md:justify-center">
          <SpeakingRecorder />
        </div>
      );
    }

    content = (
      <SplitTestUI
        leftPanel={leftPanel}
        rightPanel={rightPanel}
        classNames={{ container: "md:max-h-[calc(100vh-158px)]" }}
      />
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <TestUIHeader />
      <div className="flex flex-1 flex-col px-4">{content}</div>
    </div>
  );
};
