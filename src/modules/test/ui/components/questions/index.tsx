import { cn } from "@/lib/utils";
import { useTest } from "@/modules/test/hooks/use-test";
import { Question, QuestionType } from "@/modules/test/types";
import { QuestionProvider } from "../../../contexts/question";
import { Completion } from "./completion";
import { MultipleMCQQuestion } from "./multiple_mcq";
import { SingleMCQQuestion } from "./single_mcq";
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
      return <TrueFalseQuestion question={question} />;
    case "single_mcq":
      return <SingleMCQQuestion question={question} />;
    case "multiple_mcq":
      return <MultipleMCQQuestion question={question} />;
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
    <QuestionProvider question={question}>
      <div className="max-w-sm">{renderQuestionByType({ type, question })}</div>
    </QuestionProvider>
  );
};

export const Questions = () => {
  const { activeQuestionGroup, component } = useTest();
  const { type = "single_mcq", questions = [] } = activeQuestionGroup || {};

  const isGrid = !["completion"].includes(type) && component === "listening";
  return (
    <div className="@container">
      <div
        className={cn("gap-x-6 gap-y-8", {
          "grid @md:grid-cols-1 @lg:grid-cols-2": isGrid,
          "flex flex-col": !isGrid,
        })}
      >
        {questions.map((question: Question) => (
          <QuestionComponent
            key={question.id}
            type={type}
            question={question}
          />
        ))}
      </div>
    </div>
  );
};
