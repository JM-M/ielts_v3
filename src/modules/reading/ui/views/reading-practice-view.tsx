"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import {
	ResizablePanelGroup,
	ResizablePanel,
	ResizableHandle,
} from "@/components/ui/resizable";
import { ReadingPassage } from "../components/reading-passage";
import { QuestionGroup } from "@/modules/test/ui/components/question-group";

export const ReadingPracticeView = () => {
	const isMobile = useIsMobile();

	return (
		<div className="h-full w-full">
			<ResizablePanelGroup
				direction={isMobile ? "vertical" : "horizontal"}
				className="h-full w-full"
			>
				<ResizablePanel defaultSize={50} minSize={20}>
					<div className="h-full overflow-y-auto">
						<ReadingPassage />
					</div>
				</ResizablePanel>

				<ResizableHandle className="bg-primary" withHandle />

				<ResizablePanel defaultSize={50} minSize={20}>
					<div className="h-full overflow-y-auto">
						<QuestionGroup />
					</div>
				</ResizablePanel>
			</ResizablePanelGroup>
		</div>
	);
};
