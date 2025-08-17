import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { groupBy } from "lodash-es";
import { useTest } from "../../hooks/use-test";

interface QuestionNavDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const QuestionNavDialog = ({
  open,
  onOpenChange,
}: QuestionNavDialogProps) => {
  const {
    questionId,
    componentQuestionNumbers,
    setQuestionNumberAndSyncContext,
  } = useTest();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[333px]">
        <DialogTitle>Question Navigation</DialogTitle>
        <DialogDescription>
          Navigate to a specific question in the test.
        </DialogDescription>
        <div className="flex flex-col gap-5">
          {Object.entries(groupBy(componentQuestionNumbers, "part")).map(
            ([part, componentQuestionNumbers]) => {
              return (
                <div key={part} className="flex items-start gap-3">
                  <h3 className="font-semibold">Part {part}</h3>
                  <ul className="flex flex-1 flex-wrap gap-2">
                    {componentQuestionNumbers.map((componentQuestionNumber) => {
                      const isActive =
                        componentQuestionNumber.questionId === questionId;
                      return (
                        <li
                          key={`${componentQuestionNumber.questionId}-${componentQuestionNumber.number}`}
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className={cn(
                              "size-8",
                              isActive && "border-primary",
                            )}
                            onClick={() => {
                              setQuestionNumberAndSyncContext(
                                componentQuestionNumber.number,
                              );
                              onOpenChange(false);
                            }}
                          >
                            {componentQuestionNumber.number}
                          </Button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            },
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
