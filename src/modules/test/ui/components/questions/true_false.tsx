"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { useResultHelpers } from "@/modules/test/hooks/use-result-helpers";
import { useTest } from "@/modules/test/hooks/use-test";
import { Question } from "@/modules/test/types";
import { useAnswerHelpers } from "../../../hooks/use-answers";
import { CorrectnessIcon } from "../correctness-icon";
import { ContentRenderer } from "./content-renderer";
import { Numbering } from "./numbering";

export const TrueFalseQuestion = ({ question }: { question: Question }) => {
  const { mode, setQuestionNumber, setQuestionIdAndSyncContext } = useTest();
  const isTestMode = mode === "test";

  const { setSimpleAnswer, getSimpleAnswer, isAnswerCorrect } =
    useAnswerHelpers();
  const isCorrect = isAnswerCorrect(question.id, question.start);

  const { getQuestionAnswerKey } = useResultHelpers();
  const answerKey = getQuestionAnswerKey(question.id, question.start);

  // Get the current answer for this question
  const selectedOption = getSimpleAnswer(question.id, question.start) || "";

  const options = [
    { value: "true", label: "TRUE" },
    { value: "false", label: "FALSE" },
    { value: "not-given", label: "NOT GIVEN" },
  ];

  const { start, end, contentJSONstring } = question;

  const handleOptionChange = (value: string) => {
    if (!isTestMode) return;
    setSimpleAnswer(question.id, start, value, "true_false");
  };

  const handleClick = () => {
    setQuestionIdAndSyncContext(question.id);
    setQuestionNumber(question.start);
  };

  return (
    <div onClick={handleClick}>
      <div>
        <Numbering start={start} end={end} />
        <ContentRenderer contentJSONstring={contentJSONstring} />
      </div>
      <RadioGroup
        value={selectedOption}
        onValueChange={handleOptionChange}
        id={question.id}
      >
        <ul className="mt-3 space-y-3">
          {options.map((option) => {
            const isCorrectAnswer = answerKey?.correctAnswers.includes(
              option.value,
            );
            const isSelected = selectedOption === option.value;
            const optionId = `${question.id}-${option.value}`;
            return (
              <li
                key={option.value}
                className={cn(
                  "flex items-center justify-between gap-x-2 rounded-lg border-2 p-2",
                  isSelected && "border-primary",
                )}
                onClick={() => handleOptionChange(option.value)}
              >
                <Label htmlFor={optionId} className="block w-full font-normal">
                  {option.label}
                </Label>
                {isTestMode ? (
                  <RadioGroupItem value={option.value} id={optionId} />
                ) : isSelected || isCorrect || isCorrectAnswer ? (
                  <CorrectnessIcon
                    className="size-4"
                    isCorrect={isCorrectAnswer || Boolean(isCorrect)}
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
