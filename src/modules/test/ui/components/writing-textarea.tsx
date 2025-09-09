import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useAnswerHelpers } from "@/modules/test/hooks/use-answers";
import { useTest } from "@/modules/test/hooks/use-test";
import { useEffect, useState } from "react";

export const WritingTextarea = ({
  className,
  ...props
}: React.ComponentProps<typeof Textarea>) => {
  const { activeQuestionGroup } = useTest();
  const { setCompletionAnswer, getCompletionAnswer } = useAnswerHelpers();
  const [value, setValue] = useState("");

  // Get the current question from the active question group
  const currentQuestion = activeQuestionGroup?.questions?.[0];

  // Calculate word count
  const wordCount = value.trim() === "" ? 0 : value.trim().split(/\s+/).length;

  useEffect(() => {
    if (currentQuestion) {
      // Load existing answer if available
      const existingAnswer = getCompletionAnswer(
        currentQuestion.id,
        currentQuestion.start,
      );
      setValue(existingAnswer || "");
    }
  }, [currentQuestion, getCompletionAnswer]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    if (currentQuestion) {
      // Save the answer
      setCompletionAnswer(currentQuestion.id, currentQuestion.start, newValue);
    }
  };

  return (
    <div className="relative mx-1 h-full">
      <h3 className="mb-3 text-sm font-medium">Your Response</h3>
      <Textarea
        className={cn("h-full", className)}
        placeholder="Enter your answer here..."
        value={value}
        onChange={handleChange}
        {...props}
      />
      <div className="text-muted-foreground absolute right-2 bottom-2 text-sm">
        {wordCount} words
      </div>
    </div>
  );
};
