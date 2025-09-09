# Writing Scoring UI Integration Guide

## Overview

The LLM-based writing scoring system has been enhanced to provide data in the exact format needed by your UI components. The scoring function now returns structured data that directly maps to your existing `WritingFeedback` components.

## Key Changes Made

### 1. Enhanced Schema Structure

The `WritingScoreSchema` now includes UI-specific fields:

```typescript
const WritingScoreSchema = z.object({
  // ... existing fields
  taskAchievement: z.object({
    score: z.number().min(0).max(9),
    comments: z.string(),
    strengths: z.array(z.string()), // NEW: Individual strengths
    weaknesses: z.array(z.string()), // NEW: Individual weaknesses
  }),
  // ... same structure for other criteria
  chartData: z.array(
    z.object({
      criteria: z.string(),
      score: z.number(),
    }),
  ), // NEW: Ready-to-use chart data
  recommendations: z.array(z.string()), // NEW: Specific recommendations
});
```

### 2. UI-Ready Data Structure

Added `WritingFeedbackData` interface that matches your UI components:

```typescript
export interface WritingFeedbackData {
  chartData: Array<{ criteria: string; score: number }>;
  overallScore: number;
  criteria: {
    taskAchievement: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
    coherenceAndCohesion: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
    lexicalResource: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
    grammaticalRangeAndAccuracy: {
      score: number;
      comments: string;
      strengths: string[];
      weaknesses: string[];
    };
  };
  overallComments: string;
  recommendations: string[];
  wordCount: number;
}
```

### 3. Helper Function

Added `transformToUIFeedback()` function to convert raw scoring data to UI format:

```typescript
export const transformToUIFeedback = (
  score: WritingScore,
): WritingFeedbackData => {
  // Transforms the raw LLM output to UI-ready format
};
```

### 4. Enhanced Prompt

Updated the LLM prompt to generate UI-specific data:

- Individual strengths and weaknesses for each criterion
- Chart data in the correct format
- Specific recommendations for improvement
- Structured feedback for each IELTS criterion

## Usage in Your UI Components

### 1. Getting the Data

```typescript
import { scoreWriting } from "@/modules/test/server/actions/scoring/writing";

const result = await scoreWriting({
  testSessionId: "session-123",
  answers: writingAnswers,
});

// Access UI-ready data
const uiFeedback = result.uiFeedback; // Array of WritingFeedbackData
const firstEssayFeedback = uiFeedback[0]; // First essay's feedback
```

### 2. Using in Components

```typescript
// In your WritingFeedback component
import { WritingFeedbackData } from "@/modules/test/server/actions/scoring/writing";

export const WritingFeedback = ({ feedbackData }: { feedbackData: WritingFeedbackData }) => {
  return (
    <div>
      {/* Overview Tab */}
      <ScoresChart data={feedbackData.chartData} showAverageScore />

      {/* Individual Criteria */}
      <div>
        <h4>Task Achievement</h4>
        <ScoresChart data={[{ criteria: "Task Achievement", score: feedbackData.criteria.taskAchievement.score }]} />
        <p>{feedbackData.criteria.taskAchievement.comments}</p>

        <h5>Strengths</h5>
        <ul>
          {feedbackData.criteria.taskAchievement.strengths.map((strength, i) => (
            <li key={i}>{strength}</li>
          ))}
        </ul>

        <h5>Weaknesses</h5>
        <ul>
          {feedbackData.criteria.taskAchievement.weaknesses.map((weakness, i) => (
            <li key={i}>{weakness}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
```

### 3. Data Mapping

| UI Component               | Data Source                                    | Description                          |
| -------------------------- | ---------------------------------------------- | ------------------------------------ |
| `ScoresChart` (Overview)   | `feedbackData.chartData`                       | Array of `{criteria, score}` objects |
| `ScoresChart` (Individual) | `feedbackData.criteria.{criterion}.score`      | Single score for specific criterion  |
| Comments                   | `feedbackData.criteria.{criterion}.comments`   | Detailed examiner comments           |
| Strengths                  | `feedbackData.criteria.{criterion}.strengths`  | Array of specific strengths          |
| Weaknesses                 | `feedbackData.criteria.{criterion}.weaknesses` | Array of specific weaknesses         |
| Overall Comments           | `feedbackData.overallComments`                 | General feedback                     |
| Recommendations            | `feedbackData.recommendations`                 | Specific improvement suggestions     |

## Console Output

The enhanced logging now shows:

```
=== IELTS WRITING TASK 2 SCORE ===
Overall Band Score: 7.5/9
Word Count: 285

=== CHART DATA (for UI) ===
[
  { "criteria": "Task Achievement", "score": 7.5 },
  { "criteria": "Coherence and Cohesion", "score": 8.0 },
  { "criteria": "Lexical Resource", "score": 7.0 },
  { "criteria": "Grammatical Range and Accuracy", "score": 7.5 }
]

=== TASK ACHIEVEMENT ===
Score: 7.5/9
Comments: [Detailed examiner comments]
Strengths:
  1. [Specific strength 1]
  2. [Specific strength 2]
  ...
Weaknesses:
  1. [Specific weakness 1]
  2. [Specific weakness 2]
  ...

[Similar detailed output for each criterion]
```

## Benefits

1. **Direct UI Integration**: Data structure matches your existing components
2. **Rich Feedback**: Individual strengths/weaknesses for each criterion
3. **Chart Ready**: Pre-formatted data for your `ScoresChart` component
4. **Comprehensive**: Includes recommendations, word count, and overall comments
5. **Type Safe**: Full TypeScript support with proper interfaces

## Next Steps

1. **Update your UI components** to use the new `WritingFeedbackData` structure
2. **Replace hardcoded data** in your existing components with the LLM-generated data
3. **Test the integration** with real essays to ensure proper data flow
4. **Customize the prompt** if you need different feedback styles or additional data

The scoring system is now fully integrated with your UI requirements and ready for production use!
