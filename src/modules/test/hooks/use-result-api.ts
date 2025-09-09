import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import {
  getAnswerKeys,
  getResult,
  getTranscriptHighlights,
} from "../server/actions";
import { useTest } from "./use-test";

export const useResultApi = () => {
  const { testSessionId } = useParams();
  const { mode, test } = useTest();

  const resultQuery = useQuery({
    queryKey: ["result"],
    queryFn: async () => await getResult(testSessionId as string),
  });

  const answerKeysQuery = useQuery({
    queryKey: ["answer-keys"],
    queryFn: async () => await getAnswerKeys(test!.id),
    enabled: mode === "review" && !!test?.id,
  });

  const transcriptHighlightsQuery = useQuery({
    queryKey: ["transcript-highlights"],
    queryFn: async () => await getTranscriptHighlights(test!.id),
    enabled: mode === "review" && !!test?.id,
  });

  return {
    resultQuery,
    answerKeysQuery,
    transcriptHighlightsQuery,
  };
};
