"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useResultHelpers } from "@/modules/test/hooks/use-result-helpers";
import { useTest } from "@/modules/test/hooks/use-test";
import { useAnswerHelpers } from "../../../hooks/use-answers";
import { Question } from "../../../types";
import { CorrectnessIcon } from "../correctness-icon";
import { ContentRenderer } from "./content-renderer";
import { Numbering } from "./numbering";

interface MultipleMCQProps {
  question: Question;
}

export const MultipleMCQQuestion = ({ question }: MultipleMCQProps) => {
  const { id, contentJSONString, options = [], start, end } = question;

  const { mode, setQuestionNumber, setQuestionIdAndSyncContext } = useTest();
  const isTestMode = mode === "test";

  const { setMultipleMCQAnswer, getMultipleMCQAnswer, isAnswerCorrect } =
    useAnswerHelpers();
  const isCorrect = isAnswerCorrect(id, start);

  const { getQuestionAnswerKey } = useResultHelpers();
  const answerKey = getQuestionAnswerKey(id, start);

  // Get the current answer for this question
  const currentAnswer = getMultipleMCQAnswer(id, start);
  const selectedOptions = currentAnswer || [];

  const handleOptionToggle = (value: string) => {
    if (!isTestMode) return;

    const newSelectedOptions = selectedOptions.includes(value)
      ? selectedOptions.filter((option) => option !== value)
      : [...selectedOptions, value];

    setMultipleMCQAnswer(id, start, newSelectedOptions);
  };

  const handleClick = () => {
    setQuestionIdAndSyncContext(id);
    setQuestionNumber(question.start);
  };

  return (
    <div onClick={handleClick}>
      <div>
        <Numbering start={start} end={end} />
        <ContentRenderer contentJSONString={contentJSONString} />
      </div>
      <ul className="mt-3 space-y-3">
        {options.map((option) => {
          const isCorrectAnswer = answerKey?.correctAnswers.includes(
            option.value,
          );
          const isSelected = selectedOptions.includes(option.value);
          const uniqueId = `${id}_${option.value}`;
          return (
            <li
              key={option.value}
              className={cn(
                "flex items-center justify-between gap-x-2 rounded-lg border-2 p-2",
                isSelected && "border-primary",
              )}
              onClick={() => handleOptionToggle(option.value)}
            >
              <Label
                htmlFor={uniqueId}
                className="pointer-events-none block w-full font-normal"
              >
                {option.text}
              </Label>
              {isTestMode ? (
                <Checkbox
                  id={uniqueId}
                  checked={isSelected}
                  onCheckedChange={() => handleOptionToggle(option.value)}
                />
              ) : isSelected || isCorrectAnswer ? (
                <CorrectnessIcon
                  className="size-4"
                  isCorrect={isCorrectAnswer || Boolean(isCorrect)}
                />
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
