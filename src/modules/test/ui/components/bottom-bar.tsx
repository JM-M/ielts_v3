import { QuestionPagination } from "./question-pagination";

export const BottomBar = () => {
  return (
    <div className="bg-background sticky bottom-0 mt-auto flex items-center border-t px-4 py-2">
      <QuestionPagination />
    </div>
  );
};
