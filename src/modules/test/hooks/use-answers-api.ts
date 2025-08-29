import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { getAnswerKeys, getAnswers, saveAnswers } from "../server/actions";
import { Answer } from "../types";
import { useTest } from "./use-test";

export const useAnswersApi = () => {
  const { testSessionId } = useParams();
  const { test, mode } = useTest();

  const saveAnswersMutation = useMutation({
    mutationFn: async (answers: Answer[]) => {
      if (answers.length === 0 || !test) return;
      await saveAnswers(
        answers.map((answer) => ({
          ...answer,
          testSessionId: testSessionId as string,
          testId: test.id,
        })),
      );
    },
  });

  const answersQuery = useQuery({
    queryKey: ["answers", testSessionId],
    queryFn: async () => await getAnswers(testSessionId as string),
    enabled: !!testSessionId,
  });

  const answerKeysQuery = useQuery({
    queryKey: ["answer-keys", testSessionId],
    queryFn: async () => await getAnswerKeys(test!.id),
    enabled: !!testSessionId && !!test?.id && mode === "review",
  });

  return {
    saveAnswersMutation,
    answersQuery,
    answerKeysQuery,
  };
};
