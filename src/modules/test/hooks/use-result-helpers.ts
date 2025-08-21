import { useResultApi } from "./use-result-api";

export const useResultHelpers = () => {
  const { answerKeysQuery } = useResultApi();
  const answerKeys = answerKeysQuery.data;

  const getQuestionAnswerKey = (questionId: string, questionNumber: number) => {
    const answerKey = answerKeys?.find(
      (key) =>
        key.questionId === questionId && key.questionNumber === questionNumber,
    );
    return answerKey;
  };

  return {
    getQuestionAnswerKey,
  };
};
