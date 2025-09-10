import { ComponentTestCard } from "./component-test-card";

export const TestsGrid = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(20)].map((_, index) => (
          <ComponentTestCard key={index} />
        ))}
      </div>
    </div>
  );
};
