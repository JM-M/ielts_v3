import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, Grid3X3Icon } from "lucide-react";

export const TestEditorPagination = () => {
  const isMobile = useIsMobile();

  // Hardcoded data for 40 questions
  const currentQuestionNumber = 1;
  const currentPart = "1";
  const currentGroupStart = 1;
  const currentGroupEnd = 5;

  // Generate 40 questions across 4 parts (10 questions each)
  const allQuestions = Array.from({ length: 40 }, (_, i) => ({
    number: i + 1,
    part: Math.floor(i / 10) + 1,
  }));

  return (
    <div className="flex w-full items-center gap-4">
      {!isMobile && (
        <div className="flex items-center gap-4">
          <h3 className="text-sm font-medium text-nowrap">
            Part {currentPart}
          </h3>
          <ScrollArea className="w-[calc(100vw_-_237px)]">
            <ul className="flex items-center gap-2 px-2">
              {allQuestions.map((question) => {
                const isQuestionActive =
                  question.number === currentQuestionNumber;
                const isQuestionGroupActive =
                  question.number >= currentGroupStart &&
                  question.number <= currentGroupEnd;

                return (
                  <li key={question.number}>
                    <Button
                      variant={isQuestionActive ? "default" : "outline"}
                      size="icon"
                      className={cn(
                        "size-8",
                        isQuestionGroupActive && "border-primary/50",
                      )}
                    >
                      {question.number}
                    </Button>
                  </li>
                );
              })}
            </ul>
            <ScrollBar orientation="horizontal" className="h-2" />
          </ScrollArea>
        </div>
      )}
      <div className="ml-auto flex items-center justify-end gap-4">
        <Button variant="outline" className="size-8">
          <Grid3X3Icon size={1.2} />
        </Button>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="size-8">
            <ChevronLeftIcon />
          </Button>
          <Button variant="outline" size="icon" className="size-8">
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
    </div>
  );
};
