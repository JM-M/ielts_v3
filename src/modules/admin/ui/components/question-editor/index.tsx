import { QuestionType } from "@/modules/test/types";
import { CompletionEditor } from "./completion";
import { MultipleMCQEditor } from "./multiple_mcq";
import { SingleMCQEditor } from "./single_mcq";
import { TrueFalseEditor } from "./true_false";
import { YesNoEditor } from "./yes_no";

const renderQuestionEditorByType = ({ type }: { type: string }) => {
  switch (type) {
    case "yes_no":
      return <YesNoEditor />;
    case "true_false":
      return <TrueFalseEditor />;
    case "single_mcq":
      return <SingleMCQEditor />;
    case "multiple_mcq":
      return <MultipleMCQEditor />;
    case "completion":
      return <CompletionEditor />;
    default:
      return <SingleMCQEditor />; // Default fallback
  }
};

interface QuestionEditorProps {
  type: QuestionType;
}

export const QuestionEditor = ({ type }: QuestionEditorProps) => {
  return (
    <div className="mx-auto w-full max-w-4xl">
      {renderQuestionEditorByType({ type })}
    </div>
  );
};

// Export individual editors
export { CompletionEditor } from "./completion";
export { MultipleMCQEditor } from "./multiple_mcq";
export { SingleMCQEditor } from "./single_mcq";
export { TrueFalseEditor } from "./true_false";
export { YesNoEditor } from "./yes_no";
