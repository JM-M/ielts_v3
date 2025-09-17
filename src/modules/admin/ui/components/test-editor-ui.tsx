import { SplitTestUI } from "@/components/shared/split-test-ui";
import { PassageEditor } from "./passage-editor";

export const TestEditorUI = () => {
  const component = "reading";

  let leftPanel, rightPanel;
  if (component === "reading") {
    leftPanel = <PassageEditor />;
    rightPanel = <div>Right Panel</div>;
  }

  return (
    <SplitTestUI
      leftPanel={leftPanel}
      rightPanel={rightPanel}
      // classNames={{ container: "" }}
    />
  );
};
