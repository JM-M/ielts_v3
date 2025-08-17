import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { constructTest, getTest } from "../server/functions";

export const useTestApi = () => {
  const { testId } = useParams();

  const constructTestQuery = useQuery({
    queryKey: ["construct-test", { testId }],
    queryFn: async () => await constructTest(testId as string),
  });

  const getTestQuery = useQuery({
    queryKey: ["get-test", { testId }],
    queryFn: async () => await getTest(testId as string),
  });

  return {
    constructTestQuery,
    getTestQuery,
  };
};
