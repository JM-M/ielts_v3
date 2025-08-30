import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { constructTest } from "../server/actions";
import { scoreTest } from "../server/actions/scoring";

export const useTestApi = () => {
  const { testSessionId } = useParams();

  const constructTestQuery = useQuery({
    queryKey: ["construct-test", { testSessionId }],
    queryFn: async () => await constructTest(testSessionId as string),
    staleTime: 1000 * 60 * 60 * 4, // 24 hours
  });

  const scoreTestMutation = useMutation({
    mutationFn: async () => {
      const result = await scoreTest(testSessionId as string);
      console.log("🔍 Scoring result:", result);
      return result;
    },
  });

  // console.log("Score:", scoreTestMutation.data);

  return {
    constructTestQuery,
    scoreTestMutation,
  };
};
