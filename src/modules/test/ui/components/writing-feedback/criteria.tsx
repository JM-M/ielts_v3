import { ScoresChart } from "./scores-chart";

interface CriteriaProps {
  criteria: string;
}

export const Criteria = ({ criteria }: CriteriaProps) => {
  const chartData = [{ criteria, score: 7.5 }];

  return (
    <div className="space-y-4 py-2">
      <div>
        <h4 className="text-lg font-medium">{criteria}</h4>
        <ScoresChart data={chartData} />
        <p className="text-lg italic">
          Your ideas are generally clear, but linking words are limited.
        </p>
      </div>
      <div>
        <h5 className="text-sm font-medium">Strengths</h5>
        <ul className="list-disc pl-5">
          <li>Your ideas are generally clear</li>
          <li>You use a range of linking words</li>
          <li>Your ideas are generally clear</li>
          <li>You use a range of linking words</li>
          <li>Your ideas are generally clear</li>
          <li>You use a range of linking words</li>
        </ul>
      </div>
      <div>
        <h5 className="text-sm font-medium">Weaknesses</h5>
        <ul className="list-disc pl-5">
          <li>Your ideas are generally clear</li>
          <li>You use a range of linking words</li>
          <li>Your ideas are generally clear</li>
          <li>You use a range of linking words</li>
          <li>Your ideas are generally clear</li>
          <li>You use a range of linking words</li>
        </ul>
      </div>
    </div>
  );
};
