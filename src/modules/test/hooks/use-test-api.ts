import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { constructTest, getTest, scoreTest } from "../server/functions";

export const useTestApi = () => {
  const { testId } = useParams();

  const getTestQuery = useQuery({
    queryKey: ["get-test", { testId }],
    queryFn: async () => await getTest(testId as string),
  });

  const constructTestQuery = useQuery({
    queryKey: ["construct-test", { testId }],
    queryFn: async () => await constructTest(testId as string),
  });

  const scoreTestMutation = useMutation({
    mutationFn: async () => {
      const result = await scoreTest(testId as string);
      console.log(
        "🔍 Scoring result:",
        result.reading.scoredAnswers.map(
          (r) => `${r.questionNumber}-${r.correct}`,
        ),
      );
      return result;
    },
  });

  return {
    getTestQuery,
    constructTestQuery,
    scoreTestMutation,
  };
};
