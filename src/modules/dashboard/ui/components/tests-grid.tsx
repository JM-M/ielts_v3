import { InfiniteLoadingTrigger } from "@/components/shared/infinite-loading-trigger";
import { Spinner2 } from "@/components/shared/spinner-2";
import { jsonContentToPlainText } from "@/lib/rich-text/utils";
import { useTestsApi } from "../../hooks/use-tests-api";
import { useTestsFilter } from "../../hooks/use-tests-filter";
import { TestCard } from "./test-card";

export const TestsGrid = () => {
  const [testsFilter] = useTestsFilter();

  const {
    fullTestsInifiniteQuery,
    writingTestsInfiniteQuery,
    speakingTestsInfiniteQuery,
    listeningTestsInfiniteQuery,
    readingTestsInfiniteQuery,
  } = useTestsApi();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let testsInifiniteQuery: any = fullTestsInifiniteQuery;
  if (testsFilter.type === "writing") {
    testsInifiniteQuery = writingTestsInfiniteQuery;
  } else if (testsFilter.type === "speaking") {
    testsInifiniteQuery = speakingTestsInfiniteQuery;
  } else if (testsFilter.type === "listening") {
    testsInifiniteQuery = listeningTestsInfiniteQuery;
  } else if (testsFilter.type === "reading") {
    testsInifiniteQuery = readingTestsInfiniteQuery;
  }

  const {
    data,
    isLoading,
    isError,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = testsInifiniteQuery;

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="flex items-center space-x-2">
          <Spinner2 />
          <span className="text-gray-600">Loading tests...</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-center">
          <div className="mb-2 text-red-600">Failed to load tests</div>
          <div className="text-sm text-gray-500">
            {error?.message || "An error occurred while loading tests"}
          </div>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex justify-center py-12">
        <div className="text-center">
          <div className="mb-2 text-gray-600">No tests found</div>
          <div className="text-sm text-gray-500">
            Try adjusting your filters or check back later
          </div>
        </div>
      </div>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let tests: { title: string; testId: string }[] = data.map((test: any) => ({
    title: test.name,
    testId: test.id,
  }));

  if (testsFilter.type === "writing") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tests = data.map((question: any) => ({
      title: jsonContentToPlainText(JSON.parse(question.contentJSONString)), // TODO: Use some sort of summary instead
      testId: question.testId,
    }));
  } else if (testsFilter.type === "speaking") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tests = data.map((question: any) => ({
      title: "Hi", // TODO: Use some sort of the short summary instead
      testId: question.testId,
    }));
  } else if (testsFilter.type === "listening") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tests = data.map((recording: any) => ({
      title: "Hi", // TODO: Use some sort of the short summary instead
      testId: recording.testId,
    }));
  } else if (testsFilter.type === "reading") {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tests = data.map((passage: any) => ({
      title: passage.title,
      testId: passage.testId,
    }));
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tests.map((test, i) => (
          <TestCard
            key={i}
            type={testsFilter.type}
            title={test.title}
            testId={test.testId}
          />
        ))}
      </div>

      <InfiniteLoadingTrigger
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        fetchNextPage={fetchNextPage}
      />
    </div>
  );
};
