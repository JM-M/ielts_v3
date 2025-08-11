import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useIsMobile } from "@/hooks/use-mobile";
import { ReactNode } from "react";

interface SplitTestUIProps {
  leftPanel: ReactNode;
  rightPanel: ReactNode;
}

export const SplitTestUI = ({ leftPanel, rightPanel }: SplitTestUIProps) => {
  const isMobile = useIsMobile();

  return (
    <div className="flex w-full flex-1 flex-col md:max-h-screen">
      <ResizablePanelGroup
        direction={isMobile ? "vertical" : "horizontal"}
        className="w-full flex-1 p-0 md:max-h-[calc(100vh-140px)]"
      >
        <ResizablePanel defaultSize={50} minSize={20}>
          <ScrollArea className="h-full py-3 md:pr-3">{leftPanel}</ScrollArea>
        </ResizablePanel>

        <ResizableHandle className="md:ml-0.5" withHandle />

        <ResizablePanel defaultSize={50} minSize={20}>
          <ScrollArea className="h-full w-full py-3 pr-3 md:pl-3">
            {rightPanel}
          </ScrollArea>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};
