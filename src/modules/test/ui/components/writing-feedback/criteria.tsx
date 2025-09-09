import { useContext } from "react";
import { AnswerContext } from "../../../contexts/answers";
import { useTest } from "../../../hooks/use-test";
import { ScoresChart } from "./scores-chart";

interface CriteriaProps {
  criteria: string;
}

export const Criteria = ({ criteria }: CriteriaProps) => {
  const { writingFeedback } = useContext(AnswerContext)!;
  const { activeQuestionGroup } = useTest();

  // Get feedback for the current writing question
  const currentQuestion = activeQuestionGroup?.questions[0];
  const feedback = currentQuestion 
    ? writingFeedback.find(f => f.questionId === currentQuestion.id)
    : null;

  // Get the specific criterion data
  const getCriterionData = () => {
    if (!feedback?.feedbackData) {
      return {
        score: 0,
        comments: "No feedback available yet.",
        strengths: [],
        weaknesses: [],
      };
    }

    const { criteria: feedbackCriteria } = feedback.feedbackData;
    
    switch (criteria) {
      case "Task Achievement":
        return feedbackCriteria.taskAchievement;
      case "Coherence & Cohesion":
        return feedbackCriteria.coherenceAndCohesion;
      case "Lexical Resource":
        return feedbackCriteria.lexicalResource;
      case "Grammatical Range & Accuracy":
        return feedbackCriteria.grammaticalRangeAndAccuracy;
      default:
        return {
          score: 0,
          comments: "No feedback available yet.",
          strengths: [],
          weaknesses: [],
        };
    }
  };

  const criterionData = getCriterionData();
  const chartData = [{ criteria, score: criterionData.score }];

  return (
    <div className="space-y-4 py-2">
      <div>
        <h4 className="text-lg font-medium">{criteria}</h4>
        <ScoresChart data={chartData} />
        <p className="text-lg italic">
          {criterionData.comments}
        </p>
      </div>
      <div>
        <h5 className="text-sm font-medium">Strengths</h5>
        <ul className="list-disc pl-5">
          {criterionData.strengths.length > 0 ? (
            criterionData.strengths.map((strength, index) => (
              <li key={index}>{strength}</li>
            ))
          ) : (
            <li className="text-muted-foreground">No specific strengths identified yet.</li>
          )}
        </ul>
      </div>
      <div>
        <h5 className="text-sm font-medium">Weaknesses</h5>
        <ul className="list-disc pl-5">
          {criterionData.weaknesses.length > 0 ? (
            criterionData.weaknesses.map((weakness, index) => (
              <li key={index}>{weakness}</li>
            ))
          ) : (
            <li className="text-muted-foreground">No specific weaknesses identified yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
};
