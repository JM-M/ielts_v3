import { useContext } from "react";
import { AnswerContext } from "../../../contexts/answers";
import { useTest } from "../../../hooks/use-test";
import { ScoresChart } from "./scores-chart";
import { Suggestions } from "./suggestions";

export const Overview = () => {
  const { writingFeedback } = useContext(AnswerContext)!;
  const { activeQuestionGroup } = useTest();

  // Get feedback for the current writing question
  const currentQuestion = activeQuestionGroup?.questions[0];
  const feedback = currentQuestion 
    ? writingFeedback.find(f => f.questionId === currentQuestion.id)
    : null;

  const chartData = feedback?.chartData || [
    { criteria: "Task Achievement", score: 0 },
    { criteria: "Coherence and Cohesion", score: 0 },
    { criteria: "Lexical Resource", score: 0 },
    { criteria: "Grammatical Range and Accuracy", score: 0 },
  ];

  return (
    <div className="space-y-4 py-2">
      <div>
        <h3 className="text-lg font-medium">Scores</h3>
        <ScoresChart data={chartData} showAverageScore />
      </div>
      <div>
        <h3 className="text-lg font-medium">Recommendation</h3>
        <Suggestions feedback={feedback} />
      </div>
    </div>
  );
};
