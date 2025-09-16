import { useMutation } from "@tanstack/react-query";
import { startTest } from "../server/actions";

export const useStartTestApi = () => {
  const startTestMutation = useMutation({
    mutationKey: ["start-test"],
    mutationFn: async (testId: string) => {
      await startTest(testId);
    },
  });

  return {
    startTestMutation,
  };
};
