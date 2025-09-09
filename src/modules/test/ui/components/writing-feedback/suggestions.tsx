import { WritingFeedback } from "../../../types";

interface SuggestionsProps {
  feedback?: WritingFeedback | null;
}

export const Suggestions = ({ feedback }: SuggestionsProps) => {
  if (!feedback?.feedbackData?.recommendations) {
    return (
      <div className="text-muted-foreground">
        No recommendations available yet. Complete your writing task to receive personalized feedback.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {feedback.feedbackData.recommendations.map((recommendation, index) => (
        <div key={index} className="flex items-start space-x-2">
          <span className="text-sm font-medium text-muted-foreground">
            {index + 1}.
          </span>
          <span className="text-sm">{recommendation}</span>
        </div>
      ))}
    </div>
  );
};
