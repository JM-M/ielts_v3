import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { constructTest, scoreTest } from "../server/functions";

export const useTestApi = () => {
  const { testSessionId } = useParams();

  const constructTestQuery = useQuery({
    queryKey: ["construct-test", { testSessionId }],
    queryFn: async () => await constructTest(testSessionId as string),
  });

  const scoreTestMutation = useMutation({
    mutationFn: async () => {
      const result = await scoreTest(testSessionId as string);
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
    constructTestQuery,
    scoreTestMutation,
  };
};
