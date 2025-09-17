import { SplitTestUI } from "@/components/shared/split-test-ui";
import { PassageEditor } from "./passage-editor";
import { QuestionGroupEditor } from "./question-group-editor";

export const TestEditorUI = () => {
  const component = "reading";

  let leftPanel, rightPanel;
  if (component === "reading") {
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
