import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useTest } from "../../hooks/use-test";
import { Question } from "../../types";

interface QuestionNavDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const QuestionNavDialog = ({
  open,
  onOpenChange,
}: QuestionNavDialogProps) => {
  const { activeQuestionGroup, questionNumbers, setGroupIdWithPartUpdate } =
    useTest();
  const { start = 1, end = 1 } = activeQuestionGroup || {};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[333px]">
        <DialogTitle>Question Navigation</DialogTitle>
        <DialogDescription>
          Navigate to a specific question in the test.
        </DialogDescription>
        <div className="flex flex-col gap-4">
          {questionNumbers.map((part) => (
            <div key={part.name} className="flex items-start gap-3">
              <h3 className="font-semibold">Part {part.name}</h3>
              <ul className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(2rem,1fr))] gap-2">
                {part.questions.flatMap(
                  (
                    question: Question & { questionNumbers: number[] },
                    i: number,
                  ) => {
                    return question.questionNumbers.map(
                      (questionNumber: number) => {
                        const isActive =
                          questionNumber >= start && questionNumber <= end;
                        return (
                          <li key={`${question.id}-${questionNumber}`}>
                            <Button
                              variant="outline"
                              size="sm"
                              className={cn(
                                "size-8",
                                isActive && "border-primary",
                              )}
                              onClick={() => {
                                setGroupIdWithPartUpdate(question.groupId);
                                onOpenChange(false);
                              }}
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
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
