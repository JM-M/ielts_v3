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
      return <Completion question={question} />; // Default fallback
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
  const { activeQuestionGroup, component } = useTest();
  const { type = "single_mcq", questions = [] } = activeQuestionGroup || {};

  const isGrid = !["completion"].includes(type) && component === "listening";
  return (
    <div
      className={cn({
        "grid gap-4 md:grid-cols-2": isGrid,
        "flex flex-col gap-4": !isGrid,
      })}
    >
      {questions.map((question: Question) => (
        <QuestionComponent key={question.id} type={type} question={question} />
      ))}
    </div>
  );
};
