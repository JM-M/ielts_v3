import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SplitTestUIProps {
  leftPanel: ReactNode;
  rightPanel: ReactNode;
  classNames?: {
    container?: string;
  };
}

export const SplitTestUI = ({
  leftPanel,
  rightPanel,
  classNames,
}: SplitTestUIProps) => {
  const isMobile = useIsMobile();

  return (
    <div className={cn("flex w-full flex-1 flex-col", classNames?.container)}>
      <ResizablePanelGroup
        direction={isMobile ? "vertical" : "horizontal"}
        className="w-full flex-1 p-0 md:max-h-[calc(100vh-140px)]"
      >
        <ResizablePanel defaultSize={50} minSize={20}>
          <ScrollArea className="h-full md:pr-3">
            <div className="py-3">{leftPanel}</div>
          </ScrollArea>
        </ResizablePanel>

        <ResizableHandle className="md:ml-0.5" withHandle />

        <ResizablePanel defaultSize={50} minSize={20}>
          <ScrollArea className="h-full w-full pr-3 md:pl-3">
            <div className="py-3">{rightPanel}</div>
          </ScrollArea>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
};
