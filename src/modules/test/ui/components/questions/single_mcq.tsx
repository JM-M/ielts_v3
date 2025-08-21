"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { useResultHelpers } from "@/modules/test/hooks/use-result-helpers";
import { useTest } from "@/modules/test/hooks/use-test";
import { useAnswerHelpers } from "../../../hooks/use-answers";
import { Question } from "../../../types";
import { CorrectnessIcon } from "../correctness-icon";
import { ContentRenderer } from "./content-renderer";
import { Numbering } from "./numbering";

interface SingleMCQProps {
  question: Question;
}

export const SingleMCQQuestion = ({ question }: SingleMCQProps) => {
  const { id, contentJSONstring, options = [], start, end } = question;

  const { mode, setQuestionNumber, setQuestionIdAndSyncContext } = useTest();
  const isTestMode = mode === "test";

  const { setSimpleAnswer, getSimpleAnswer, isAnswerCorrect } =
    useAnswerHelpers();
  const isCorrect = isAnswerCorrect(id, start);

  const { getQuestionAnswerKey } = useResultHelpers();
  const answerKey = getQuestionAnswerKey(id, start);

  // Get the current answer for this question
  const selectedOption = getSimpleAnswer(id, start) || "";

  const handleOptionChange = (value: string) => {
    if (!isTestMode) return;
    setSimpleAnswer(id, start, value, "single_mcq");
  };

  const handleClick = () => {
    setQuestionIdAndSyncContext(id);
    setQuestionNumber(start);
  };

  return (
    <div onClick={handleClick}>
      <div>
        <Numbering start={start} end={end} />
        <ContentRenderer contentJSONstring={contentJSONstring} />
      </div>
      <RadioGroup value={selectedOption} onValueChange={handleOptionChange}>
        <ul className="mt-3 space-y-3">
          {options.map((option) => {
            const isCorrectAnswer = answerKey?.correctAnswers.includes(
              option.value,
            );
            const isSelected = selectedOption === option.value;
            const uniqueId = `${id}_${option.value}`;

            return (
              <li
                key={option.value}
                className={cn(
                  "flex items-center justify-between gap-x-2 rounded-lg border-2 p-2",
                  isSelected && "border-primary",
                )}
                onClick={() => handleOptionChange(option.value)}
              >
                <Label htmlFor={uniqueId} className="block w-full font-normal">
                  {option.text}
                </Label>
                {isTestMode ? (
                  <RadioGroupItem value={option.value} id={uniqueId} />
                ) : isSelected || isCorrect || isCorrectAnswer ? (
                  <CorrectnessIcon
                    className="size-4"
                    isCorrect={
                      isCorrect || isCorrectAnswer || Boolean(isCorrect)
                    }
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      </RadioGroup>
    </div>
  );
};
