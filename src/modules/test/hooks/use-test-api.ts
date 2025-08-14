import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { constructTest } from "../server/functions";

export const useTestApi = () => {
  const { testId } = useParams();

  const constructTestQuery = useQuery({
    queryKey: ["test"],
    queryFn: async () => await constructTest(testId as string),
  });

  return {
    constructTestQuery,
  };
};
