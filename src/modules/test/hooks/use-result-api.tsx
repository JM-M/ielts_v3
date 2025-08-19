import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { getResult } from "../server/functions";

export const useResultApi = () => {
  const { testSessionId } = useParams();

  const resultQuery = useQuery({
    queryKey: ["result"],
    queryFn: async () => await getResult(testSessionId as string),
  });

  return {
    resultQuery,
  };
};
