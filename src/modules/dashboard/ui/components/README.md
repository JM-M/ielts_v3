# Infinite Loading Implementation

This implementation uses `react-intersection-observer` to automatically load more data when the user scrolls near the bottom of the list.

## Components

### InfiniteLoadingTrigger

A reusable component that triggers infinite loading when it comes into view.

**Props:**

- `hasNextPage?: boolean` - Whether there are more pages to load
- `isFetchingNextPage: boolean` - Whether currently fetching the next page
- `fetchNextPage: () => void` - Function to fetch the next page
- `children?: React.ReactNode` - Optional children to render

**Features:**

- Uses `react-intersection-observer` with 100px root margin for smooth loading
- Shows loading spinner when fetching
- Displays appropriate messages for different states
- Automatically triggers `fetchNextPage` when in view

## Usage Example

```tsx
import { InfiniteLoadingTrigger } from "./infinite-loading-trigger";
import { useInfiniteQuery } from "@tanstack/react-query";

const MyComponent = () => {
  const {
    data,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["my-data"],
    queryFn: ({ pageParam = 0 }) => fetchData({ page: pageParam }),
    getNextPageParam: (lastPage, pages) => {
      if (lastPage.length < PAGE_SIZE) return undefined;
      return pages.length;
    },
    initialPageParam: 0,
    select: (data) => data.pages.flat(),
  });

  return (
    <div>
      {data?.map((item) => (
        <ItemComponent key={item.id} item={item} />
      ))}

      <InfiniteLoadingTrigger
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        fetchNextPage={fetchNextPage}
      />
    </div>
  );
};
```

## Key Features

1. **Automatic Loading**: Triggers when the trigger element is 100px away from viewport
2. **Loading States**: Shows spinner and appropriate messages
3. **Error Handling**: Graceful error states with retry options
4. **Performance**: Uses intersection observer for efficient scroll detection
5. **Accessibility**: Proper loading indicators and state messages

## Configuration

The intersection observer can be configured by modifying the `useInView` options in `InfiniteLoadingTrigger`:

```tsx
const { ref, inView } = useInView({
  threshold: 0, // Trigger when any part is visible
  rootMargin: "100px", // Start loading 100px before element is visible
});
```
