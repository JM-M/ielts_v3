import { useMutation } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { saveAnswers } from "../server/functions";
import { Answer } from "../types";

export const useAnswersApi = () => {
  const { testId } = useParams();

  const saveAnswersMutation = useMutation({
    mutationFn: async (answers: Answer[]) => {
      if (answers.length === 0) return;
      await saveAnswers({ answers, testId: testId as string });
    },
    onSuccess: () => {
      console.log("Answers saved successfully");
    },
    onError: (error) => {
      console.error("Error saving answers:", error);
    },
  });

  return {
    saveAnswersMutation,
  };
};
