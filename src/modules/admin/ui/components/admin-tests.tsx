import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { InfiniteLoadingTrigger } from "@/components/shared/infinite-loading-trigger";
import { LoadingState } from "@/components/shared/loading-state";
import { useTestsApi } from "@/modules/dashboard/hooks/use-tests-api";
import { TestCard } from "@/modules/dashboard/ui/components/test-card";
import { useRouter } from "next/navigation";

export const AdminTests = () => {
  const router = useRouter();

  const { fullTestsInifiniteQuery } = useTestsApi();
  const {
    data,
    isLoading,
    isError,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = fullTestsInifiniteQuery;

  if (isLoading) {
    return <LoadingState message="Loading tests..." />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Failed to load tests"
        message={error?.message || "An error occurred while loading tests"}
      />
    );
  }

  if (!data || data.length === 0) {
    return (
      <EmptyState
        title="No tests found"
        message="Try adjusting your filters or check back later"
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data?.map((test, i) => (
          <TestCard
            key={i}
            type="full_test"
            title={test.name}
            onClick={() => router.push(`/admin/tests/${test.id}`)}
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
