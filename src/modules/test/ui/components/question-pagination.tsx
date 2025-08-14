import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, Grid3X3Icon } from "lucide-react";
import { useState } from "react";
import { useTest } from "../../hooks/use-test";
import { Question } from "../../types";
import { QuestionNavDialog } from "./question-nav-dialog";

export const QuestionPagination = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const {
    activeQuestionGroup,
    nextQuestionGroupId,
    previousQuestionGroupId,
    goToNextQuestionGroup,
    goToPreviousQuestionGroup,
    setGroupIdAndSyncContext,
    activePart,
    questionNumbers,
    questionId,
  } = useTest();
  const { start = 1, end = 1 } = activeQuestionGroup || {};

  const isMobile = useIsMobile();

  // Get the question numbers for the active part
  const activePartQuestionNumbers = questionNumbers.find(
    (part) => part.name === activePart?.name,
  );

  return (
    <>
      <QuestionNavDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      <div className="flex w-full items-center gap-4">
        {!isMobile && (
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-medium">Part {activePart?.name}</h3>
            <ul className="flex items-center gap-2">
              {activePartQuestionNumbers?.questions.flatMap(
                (question: Question & { questionNumbers: number[] }) => {
                  return question.questionNumbers.map(
                    (questionNumber: number) => {
                      const isGroupActive =
                        questionNumber >= start && questionNumber <= end;
                      let isQuestionActive = question.id === questionId;
                      if (question.end > question.start) {
                        // Handle case where the question spans multiple 'subquestions'
                      }
                      return (
                        <li key={`${question.id}-${questionNumber}`}>
                          <Button
                            variant={isQuestionActive ? "default" : "outline"}
                            size="icon"
                            className={cn(
                              "size-8",
                              isGroupActive && "border-primary/50",
                            )}
                            onClick={() =>
                              setGroupIdAndSyncContext(question.groupId)
                            }
                          >
                            {questionNumber}
                          </Button>
                        </li>
                      );
                    },
                  );
                },
              )}
            </ul>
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
