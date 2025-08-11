import { useTest } from "../../hooks/use-test";
import { ContentRenderer } from "./questions/content-renderer";

export const WritingReview = () => {
  const { activeQuestionGroup } = useTest();

  const question = activeQuestionGroup?.questions[0];

  return (
    <div>
      {question?.contentJSONstring && (
        <ContentRenderer contentJSONstring={question.contentJSONstring} />
      )}
    </div>
  );
};
