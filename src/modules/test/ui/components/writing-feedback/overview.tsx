import { ScoresChart } from "./scores-chart";
import { Suggestions } from "./suggestions";

export const Overview = () => {
  const chartData = [
    { criteria: "Task Achievement", score: 7.5 },
    { criteria: "Coherence and Cohesion", score: 8.0 },
    { criteria: "Lexical Resource", score: 7.0 },
    { criteria: "Grammatical Range and Accuracy", score: 7.5 },
  ];

  return (
    <div className="space-y-4 py-2">
      <div>
        <h3 className="text-lg font-medium">Scores</h3>
        <ScoresChart data={chartData} showAverageScore />
      </div>
      <div>
        <h3 className="text-lg font-medium">Recommendation</h3>
        <Suggestions />
      </div>
    </div>
  );
};
