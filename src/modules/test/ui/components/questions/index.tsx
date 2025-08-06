import { cn } from "@/lib/utils";
import { useTest } from "@/modules/test/hooks/use-test";
import { Question, QuestionType } from "@/modules/test/types";
import { Completion } from "./completion";
import { MultipleMCQ } from "./multiple_mcq";
import { SingleMCQ } from "./single_mcq";
import { TrueFalseQuestion } from "./true_false";
import { YesNoQuestion } from "./yes_no";

const renderQuestionByType = ({
  type,
  question,
}: {
  type: string;
  question: Question;
}) => {
  switch (type) {
    case "yes_no":
      return <YesNoQuestion question={question} />;
    case "true_false":
      return <TrueFalseQuestion />;
    case "single_mcq":
      return <SingleMCQ />;
    case "multiple_mcq":
      return <MultipleMCQ />;
    case "completion":
      return <Completion question={question} />;
    default:
      return <SingleMCQ />; // Default fallback
  }
};

const QuestionComponent = ({
  question,
  type,
}: {
  question: Question;
  type: QuestionType;
}) => {
  return (
    <div className="rounded-lg border p-3">
      {renderQuestionByType({ type, question })}
    </div>
  );
};

export const Questions = () => {
  const { activeQuestionGroup } = useTest();
  const { type = "single_mcq", questions = [] } = activeQuestionGroup || {};

  return (
    <div
      className={cn({
        "grid gap-4 md:grid-cols-2": !["completion"].includes(type),
      })}
    >
      {questions.map((question) => (
        <QuestionComponent key={question.id} type={type} question={question} />
      ))}
    </div>
  );
};
