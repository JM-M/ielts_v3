import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useIsMobile } from "@/hooks/use-mobile";
import { ReadingPassage } from "@/modules/reading/ui/components/reading-passage";
import { useTest } from "../../hooks/use-test";
import { Instruction } from "./instruction";
import { QuestionGroup } from "./question-group";
import { SpeakingExaminer } from "./speaking-examiner";
import { SpeakingRecorder } from "./speaking-recorder";
import { WritingTextarea } from "./writing-textarea";

export const SplitTestUI = () => {
  const isMobile = useIsMobile();
  const { component, activeQuestionGroup } = useTest();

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

  return (
    <div className="flex w-full flex-1 flex-col md:max-h-screen">
      <ResizablePanelGroup
        direction={isMobile ? "vertical" : "horizontal"}
        className="w-full flex-1 p-0 md:max-h-[calc(100vh-140px)]"
      >
        <ResizablePanel defaultSize={50} minSize={20}>
          <div className="h-full overflow-y-auto py-3">{leftPanel}</div>
        </ResizablePanel>

        <ResizableHandle className="md:mx-3" withHandle />

        <ResizablePanel defaultSize={50} minSize={20}>
          <div className="h-full overflow-y-auto py-3">{rightPanel}</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};
