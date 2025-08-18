import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { saveAnswers } from "../server/functions";
import { Answer } from "../types";
import { useTest } from "./use-test";

export const useAnswersApi = () => {
  const { testSessionId } = useParams();
  const { test } = useTest();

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

  return {
    saveAnswersMutation,
  };
};
