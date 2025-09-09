import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, Grid3X3Icon } from "lucide-react";
import { useState } from "react";
import { useTest } from "../../hooks/use-test";
import { QuestionNavDialog } from "./question-nav-dialog";

export const QuestionPagination = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const {
    activeQuestionGroup,
    nextQuestionGroupId,
    previousQuestionGroupId,
    activePart,
    questionId,
    questionNumber,
    componentQuestionNumbers,
    goToNextQuestionGroup,
    goToPreviousQuestionGroup,
    setQuestionNumberAndSyncContext,
    test,
  } = useTest();
  const { start = 1, end = 1 } = activeQuestionGroup || {};

  const isMobile = useIsMobile();

  return (
    <>
      <QuestionNavDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      <div className="flex w-full items-center gap-4">
        {!isMobile && (
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-medium text-nowrap">
              Part {activePart?.name}
            </h3>
            <ScrollArea className="w-[calc(100vw_-_237px)]">
              <ul className="flex items-center gap-2 px-2">
                {componentQuestionNumbers.map((componentQuestionNumber) => {
                  let isQuestionActive =
                    componentQuestionNumber.questionId === questionId;
                  const question = test?.questions.find(
                    (q) => q.id === componentQuestionNumber.questionId,
                  );
                  if (question?.start !== question?.end) {
                    isQuestionActive =
                      componentQuestionNumber.number === questionNumber;
                  }
                  const isQuestionGroupActive =
                    componentQuestionNumber.number >= start &&
                    componentQuestionNumber.number <= end;
                  return (
                    <li
                      key={`${componentQuestionNumber.questionId}-${componentQuestionNumber.number}`}
                    >
                      <Button
                        variant={isQuestionActive ? "default" : "outline"}
                        size="icon"
                        className={cn(
                          "size-8",
                          isQuestionGroupActive && "border-primary/50",
                        )}
                        onClick={() => {
                          setQuestionNumberAndSyncContext(
                            componentQuestionNumber.number,
                          );
                        }}
                      >
                        {componentQuestionNumber.number}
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
          <Button
            variant="outline"
            onClick={() => setDialogOpen(true)}
            className="size-8"
          >
            <Grid3X3Icon size={1.2} />
          </Button>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={goToPreviousQuestionGroup}
              disabled={!previousQuestionGroupId}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={goToNextQuestionGroup}
              disabled={!nextQuestionGroupId}
            >
              <ChevronRightIcon />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
