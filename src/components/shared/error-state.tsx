interface ErrorStateProps {
  title?: string;
  message?: string;
  className?: string;
}

export const ErrorState = ({
  title = "Something went wrong",
  message = "An error occurred while loading data",
  className = "flex justify-center py-12",
}: ErrorStateProps) => {
  return (
    <div className={className}>
      <div className="text-center">
        <div className="mb-2 text-red-600">{title}</div>
        <div className="text-sm text-gray-500">{message}</div>
      </div>
    </div>
  );
};
