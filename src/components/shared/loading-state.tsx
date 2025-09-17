import { Spinner2 } from "./spinner-2";

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export const LoadingState = ({
  message = "Loading...",
  className = "flex justify-center py-12",
}: LoadingStateProps) => {
  return (
    <div className={className}>
      <div className="flex items-center space-x-2">
        <Spinner2 />
        <span className="text-gray-600">{message}</span>
      </div>
    </div>
  );
};
