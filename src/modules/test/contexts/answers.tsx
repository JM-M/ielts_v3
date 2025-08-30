import { createContext, useEffect, useMemo, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { useAnswersApi } from "../hooks/use-answers-api";
import { useTest } from "../hooks/use-test";
import { Answer } from "../types";

// Answer context interface
interface AnswerContextType {
  answers: Answer[];
  setAnswer: (
    questionId: string,
    questionNumber: number,
    value: string | string[],
    audioUrl?: string,
  ) => void;
  getAnswer: (questionId: string, questionNumber: number) => Answer | undefined;
  getAnswersForQuestion: (questionId: string) => Answer[];
  clearAnswers: (questionId: string) => void;
  clearAllAnswers: () => void;
  hasAnswer: (questionId: string, questionNumber: number) => boolean;
  getAnswerCount: () => number;
}

// Create the context
export const AnswerContext = createContext<AnswerContextType | undefined>(
  undefined,
);

// Provider component
export const AnswerProvider = ({ children }: { children: React.ReactNode }) => {
  const [answers, setAnswers] = useState<Answer[]>([]);

  const { mode, test } = useTest();
  const { saveAnswersMutation, answersQuery } = useAnswersApi();

  // Update answers
  useEffect(() => {
    if (answersQuery.data) {
      setAnswers(
        answersQuery.data.map((answer) => ({
          ...answer,
          audioUrl: answer.audioUrl || undefined,
          isCorrect: answer.isCorrect || undefined,
        })),
      );
    }
  }, [answersQuery.data, mode]);

  // TODO: Modify to save only added or modified answers
  const debouncedSaveAnswers = useDebouncedCallback(
    saveAnswersMutation.mutate,
    2000,
  );

  useEffect(() => {
    debouncedSaveAnswers(answers);
  }, [answers]);

  const setAnswer = (
    questionId: string,
    questionNumber: number,
    value: string | string[],
    audioUrl?: string,
  ) => {
    setAnswers((prev) => {
      // Remove existing answer for this question number
      const filtered = prev.filter(
        (answer) =>
          !(
            answer.questionId === questionId &&
            answer.questionNumber === questionNumber
          ),
      );

      const groupId = test?.questions.find(
        (question) => question.id === questionId,
      )?.groupId;

      const type =
        test?.groups.find((group) => group.id === groupId)?.type ||
        "single_mcq"; // TODO: Better handle situation where group type is not found

      // Add new answer
      return [
        ...filtered,
        { questionId, questionNumber, value, type, audioUrl },
      ];
    });
  };

  const getAnswer = (questionId: string, questionNumber: number) => {
    return answers.find(
      (answer) =>
        answer.questionId === questionId &&
        answer.questionNumber === questionNumber,
    );
  };

  const getAnswersForQuestion = (questionId: string) => {
    return answers.filter((answer) => answer.questionId === questionId);
  };

  const clearAnswers = (questionId: string) => {
    setAnswers((prev) =>
      prev.filter((answer) => answer.questionId !== questionId),
    );
  };

  const clearAllAnswers = () => {
    setAnswers([]);
  };

  const hasAnswer = (questionId: string, questionNumber: number) => {
    return answers.some(
      (answer) =>
        answer.questionId === questionId &&
        answer.questionNumber === questionNumber,
    );
  };

  const getAnswerCount = () => {
    return answers.length;
  };

  const contextValue = useMemo(
    () => ({
      answers,
      setAnswer,
      getAnswer,
      getAnswersForQuestion,
      clearAnswers,
      clearAllAnswers,
      hasAnswer,
      getAnswerCount,
    }),
    [answers],
  );

  return (
    <AnswerContext.Provider value={contextValue}>
      {children}
    </AnswerContext.Provider>
  );
};
