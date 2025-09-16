import { DEFAULT_PAGE_SIZE } from "@/constants/api";
import { WritingType } from "@/modules/test/types";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
  fetchFullTests,
  fetchListeningTests,
  fetchReadingTests,
  fetchSpeakingTests,
  fetchWritingTests,
} from "../server/actions";
import { useTestsFilter } from "./use-tests-filter";

const getNextPageParam = (lastPage: any, pages: any) => {
  // If the last page has fewer items than pageSize, we've reached the end
  if (lastPage.length < DEFAULT_PAGE_SIZE) {
    return undefined;
  }
  // Return the next page number
  return pages.length;
};

export const useTestsApi = () => {
  const [testsFilter] = useTestsFilter();

  const fullTestsInifiniteQuery = useInfiniteQuery({
    queryKey: ["full-tests", testsFilter],
    queryFn: async ({ pageParam = 0 }) =>
      await fetchFullTests({ page: pageParam, pageSize: DEFAULT_PAGE_SIZE }),
    getNextPageParam,
    initialPageParam: 0,
    select: (data) => data.pages.flat(),
    enabled: testsFilter.type === "full_test",
  });

  const writingTestsInfiniteQuery = useInfiniteQuery({
    queryKey: ["writing-tests", testsFilter],
    queryFn: async ({ pageParam = 0 }) => {
      return await fetchWritingTests({
        page: pageParam,
        pageSize: DEFAULT_PAGE_SIZE,
        type: testsFilter.writingType as WritingType,
      });
    },
    getNextPageParam,
    initialPageParam: 0,
    select: (data) => data.pages.flat(),
    enabled: testsFilter.type === "writing",
  });

  const speakingTestsInfiniteQuery = useInfiniteQuery({
    queryKey: ["speaking-tests", testsFilter],
    queryFn: async ({ pageParam = 0 }) =>
      await fetchSpeakingTests({
        page: pageParam,
        pageSize: DEFAULT_PAGE_SIZE,
        part: testsFilter.speakingPart,
      }),
    getNextPageParam,
    initialPageParam: 0,
    select: (data) => data.pages.flat(),
    enabled: testsFilter.type === "speaking",
  });

  const listeningTestsInfiniteQuery = useInfiniteQuery({
    queryKey: ["listening-tests", testsFilter],
    queryFn: async ({ pageParam = 0 }) => {
      return await fetchListeningTests({
        page: pageParam,
        pageSize: DEFAULT_PAGE_SIZE,
        part: testsFilter.listeningPart,
      });
    },
    getNextPageParam,
    initialPageParam: 0,
    select: (data) => data.pages.flat(),
    enabled: testsFilter.type === "listening",
  });

  const readingTestsInfiniteQuery = useInfiniteQuery({
    queryKey: ["reading-tests", testsFilter],
    queryFn: async ({ pageParam = 0 }) =>
      await fetchReadingTests({
        page: pageParam,
        pageSize: DEFAULT_PAGE_SIZE,
        part: testsFilter.readingPart,
      }),
    getNextPageParam,
    initialPageParam: 0,
    select: (data) => data.pages.flat(),
    enabled: testsFilter.type === "reading",
  });

  return {
    fullTestsInifiniteQuery,
    listeningTestsInfiniteQuery,
    readingTestsInfiniteQuery,
    writingTestsInfiniteQuery,
    speakingTestsInfiniteQuery,
  };
};
