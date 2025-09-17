interface EmptyStateProps {
  title?: string;
  message?: string;
  className?: string;
}

export const EmptyState = ({
  title = "No data found",
  message = "There's nothing to display at the moment",
  className = "flex justify-center py-12",
}: EmptyStateProps) => {
  return (
    <div className={className}>
      <div className="text-center">
        <div className="mb-2 text-gray-600">{title}</div>
        <div className="text-sm text-gray-500">{message}</div>
      </div>
    </div>
  );
};
