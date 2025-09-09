import modelAnswers from "./data/writing-model-answers.json";

const main = () => {
  const cambridgeAnswers = modelAnswers.filter(
    (answer) => answer.source === "cambridge",
  );

  const writingTask2Answers = cambridgeAnswers.filter(
    (answer) => answer.type === "writing_task_2",
  );

  const uniqueBandScores = [
    ...new Set(writingTask2Answers.map((answer) => answer.band_score)),
  ].sort();

  console.log("Unique band scores for Cambridge writing_task_2 answers:");
  console.log(uniqueBandScores);

  console.log(
    "\nTotal Cambridge writing_task_2 answers:",
    writingTask2Answers.length,
  );
  console.log("Unique band scores:", uniqueBandScores);

  // Count answers for each band score, excluding 0
  const bandScoreCounts = writingTask2Answers
    .filter((answer) => answer.band_score !== "0")
    .reduce(
      (acc, answer) => {
        const score = answer.band_score;
        acc[score] = (acc[score] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

  console.log("\nNumber of answers for each band score (excluding 0):");
  Object.entries(bandScoreCounts)
    .sort(([a], [b]) => parseFloat(a) - parseFloat(b))
    .forEach(([score, count]) => {
      console.log(`Band ${score}: ${count} answers`);
    });

  // Get one example from each band score (excluding 0)
  const examplesByBandScore = writingTask2Answers
    .filter((answer) => answer.band_score !== "0")
    .reduce(
      (acc, answer) => {
        const score = answer.band_score;
        if (!acc[score]) {
          acc[score] = answer;
        }
        return acc;
      },
      {} as Record<string, any>,
    );

  // Construct the system prompt
  const systemPrompt = `You are an expert IELTS Writing Task 2 examiner. Your task is to assess student responses and assign an appropriate band score based on the official IELTS criteria.

## Band Score Examples

Below are examples of responses at different band scores to help you understand the expected quality levels:

${Object.entries(examplesByBandScore)
  .sort(([a], [b]) => parseFloat(a) - parseFloat(b))
  .map(
    ([score, example]) => `### Band ${score}

**Student Response:**
${example.response}

**Examiner Comment:**
${example.comment}

---`,
  )
  .join("\n\n")}

## Assessment Criteria

When evaluating responses, consider these four key areas:

1. **Task Response (25%)**: How well the response addresses all parts of the task
2. **Coherence and Cohesion (25%)**: Organization, logical flow, and use of cohesive devices
3. **Lexical Resource (25%)**: Range and accuracy of vocabulary
4. **Grammatical Range and Accuracy (25%)**: Variety and correctness of grammatical structures

## Instructions

- Read the student's response carefully
- Compare it against the examples above to determine the appropriate band score
- Consider the overall quality across all four criteria
- Assign a band score from 1.0 to 9.0 (can include half bands like 6.5, 7.5)
- Provide a brief justification for your score based on the criteria

## Output Format

Respond with:
- Band Score: [score]
- Justification: [brief explanation of why this score was assigned]`;

  console.log("\n" + "=".repeat(80));
  console.log("SYSTEM PROMPT FOR LLM");
  console.log("=".repeat(80));
  console.log(systemPrompt);
  console.log("=".repeat(80));

  // Save the prompt to a file
  const fs = require("fs");
  const path = require("path");

  const outputPath = path.join(__dirname, "ielts-scoring-prompt.txt");
  fs.writeFileSync(outputPath, systemPrompt);

  console.log(`\nPrompt saved to: ${outputPath}`);
};

main();
