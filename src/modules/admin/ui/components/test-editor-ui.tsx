import { SplitTestUI } from "@/components/shared/split-test-ui";
import { useTestEditorContext } from "../../contexts/test-editor";
import { PassageEditor } from "./passage-editor";
import { QuestionGroupEditor } from "./question-group-editor";
import { RecordingEditor } from "./recording-editor";

export const TestEditorUI = () => {
  const { component } = useTestEditorContext();

  // Components with single UI
  if (component === "writing") {
    return "writing";
  }

  if (component === "speaking") {
    return "speaking";
  }

  // Components with split UI
  let leftPanel, rightPanel;
  if (component === "listening") {
    leftPanel = <RecordingEditor />;
    rightPanel = <QuestionGroupEditor />;
  } else if (component === "reading") {
    leftPanel = <PassageEditor />;
    rightPanel = <QuestionGroupEditor />;
  }

  return (
    <SplitTestUI
      leftPanel={leftPanel}
      rightPanel={rightPanel}
      // classNames={{ container: "" }}
    />
  );
};
