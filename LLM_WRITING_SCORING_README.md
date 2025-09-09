# IELTS Writing Task 2 LLM Scoring Implementation

This implementation uses Vercel's AI SDK with OpenAI's GPT-4o model to automatically score IELTS Academic Writing Task 2 essays according to official IELTS band descriptors.

## Features

- **Structured Output**: Uses Zod schema for consistent, typed responses
- **Comprehensive Scoring**: Evaluates all four IELTS criteria:
  - Task Achievement (25%)
  - Coherence and Cohesion (25%)
  - Lexical Resource (25%)
  - Grammatical Range and Accuracy (25%)
- **Detailed Feedback**: Provides examiner comments, strengths, and areas for improvement
- **Word Count**: Automatically counts words in the essay
- **Console Logging**: Detailed output for testing and debugging

## Setup

1. **Install Dependencies** (already done):

   ```bash
   bun add ai @ai-sdk/openai
   ```

2. **Set up OpenAI API Key**:
   Create a `.env.local` file in the project root:

   ```bash
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Run the Test**:
   ```bash
   bun run test-writing-scoring.ts
   ```

## Usage

### In Your Application

The main scoring function is located in:
`src/modules/test/server/actions/scoring/writing.ts`

```typescript
import { scoreWriting } from "@/modules/test/server/actions/scoring/writing";

const result = await scoreWriting({
  testSessionId: "session-123",
  answers: [
    /* your answers array */
  ],
});

console.log("Writing Score:", result.writingScore);
console.log("Detailed Scores:", result.detailedScores);
```

### Direct Function Usage

```typescript
import { scoreWritingResponse } from "@/modules/test/server/actions/scoring/writing";

const score = await scoreWritingResponse({
  answer: { value: "Your essay text here..." },
  question: { contentJSONString: "Your question JSON..." },
});
```

## Output Structure

The LLM returns a structured object with:

```typescript
{
  bandScore: number,                    // Overall band score (0-9)
  taskAchievement: {
    score: number,                      // Task Achievement score (0-9)
    comments: string                    // Detailed feedback
  },
  coherenceAndCohesion: {
    score: number,                      // Coherence & Cohesion score (0-9)
    comments: string                    // Detailed feedback
  },
  lexicalResource: {
    score: number,                      // Lexical Resource score (0-9)
    comments: string                    // Detailed feedback
  },
  grammaticalRangeAndAccuracy: {
    score: number,                      // Grammar score (0-9)
    comments: string                    // Detailed feedback
  },
  overallComments: string,              // Overall examiner comments
  strengths: string[],                  // Key strengths
  areasForImprovement: string[],        // Areas for improvement
  wordCount: number                     // Word count of the essay
}
```

## Model Used

- **Model**: GPT-4o (via OpenAI)
- **Reasoning**: GPT-4o provides excellent performance for academic writing assessment with strong reasoning capabilities and consistent structured output

## Prompt Engineering

The prompt includes:

- Clear role definition as an IELTS examiner
- Official IELTS band descriptors
- Detailed scoring criteria for all four areas
- Instructions for constructive feedback
- Word count consideration

## Error Handling

The implementation includes proper error handling:

- Try-catch blocks around LLM calls
- Graceful fallback for API failures
- Detailed error logging

## Testing

Run the test script to see the implementation in action:

```bash
bun run test-writing-scoring.ts
```

This will score a sample essay and display:

- Overall band score
- Individual criterion scores
- Detailed examiner comments
- Strengths and areas for improvement
- Complete structured output

## Integration Notes

- The function integrates with your existing database schema
- Uses your existing rich-text utilities for question parsing
- Returns scores in the expected format for your application
- Includes proper TypeScript typing throughout
