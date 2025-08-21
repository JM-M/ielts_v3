import { useContext } from "react";
import { AnswerContext } from "../contexts/answers";
import { QuestionType } from "../types";

// Helper functions for specific question types
export const useAnswerHelpers = () => {
  const { setAnswer, getAnswer, hasAnswer } = useAnswers();

  const setSimpleAnswer = (
    questionId: string,
    questionNumber: number,
    value: string,
    type: QuestionType,
  ) => {
    setAnswer(questionId, questionNumber, value);
  };

  const setMultipleMCQAnswer = (
    questionId: string,
    questionNumber: number,
    selectedOptions: string[],
  ) => {
    setAnswer(questionId, questionNumber, selectedOptions);
  };

  const setCompletionAnswer = (
    questionId: string,
    questionNumber: number,
    value: string,
  ) => {
    setAnswer(questionId, questionNumber, value);
  };

  const getSimpleAnswer = (questionId: string, questionNumber: number) => {
    const answer = getAnswer(questionId, questionNumber);
    return answer?.value as string | undefined;
  };

  const getMultipleMCQAnswer = (questionId: string, questionNumber: number) => {
    const answer = getAnswer(questionId, questionNumber);
    return answer?.value as string[] | undefined;
  };

  const getCompletionAnswer = (questionId: string, questionNumber: number) => {
    const answer = getAnswer(questionId, questionNumber);
    return answer?.value as string | undefined;
  };

  const isAnswerCorrect = (questionId: string, questionNumber: number) => {
    const answer = getAnswer(questionId, questionNumber);
    return !!answer?.isCorrect;
  };

  return {
    setSimpleAnswer,
    setMultipleMCQAnswer,
    setCompletionAnswer,
    getSimpleAnswer,
    getMultipleMCQAnswer,
    getCompletionAnswer,
    hasAnswer,
    isAnswerCorrect,
  };
};

// Main hook to use the answer context
export const useAnswers = () => {
  const context = useContext(AnswerContext);
  if (context === undefined) {
    throw new Error("useAnswers must be used within an AnswerProvider");
  }
  return context;
};
