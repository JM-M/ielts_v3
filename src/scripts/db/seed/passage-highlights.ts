import { db } from "@/db";
import { passageHighlight } from "@/db/schema/test";
import { v4 as uuidv4 } from "uuid";

// Helper function to generate random text segments from a paragraph
function generateRandomHighlights(
  paragraphText: string,
  count: number,
): Array<{
  startPos: number;
  endPos: number;
  highlightedText: string;
}> {
  const highlights: Array<{
    startPos: number;
    endPos: number;
    highlightedText: string;
  }> = [];

  for (let i = 0; i < count; i++) {
    // Generate random start position between 0 and 60
    const startPos = Math.floor(Math.random() * 61); // 0 to 60 inclusive

    // Generate random end position between startPos and 60
    const maxEnd = Math.min(60, startPos + 40); // Ensure endPos doesn't exceed 60
    const minEnd = startPos + 10; // Ensure minimum highlight length of 10 characters
    const endPos = Math.floor(Math.random() * (maxEnd - minEnd + 1)) + minEnd;

    // Get the highlighted text (truncate if it exceeds paragraph length)
    const actualEndPos = Math.min(endPos, paragraphText.length);
    const highlightedText = paragraphText.substring(startPos, actualEndPos);

    highlights.push({
      startPos,
      endPos: actualEndPos,
      highlightedText,
    });
  }

  return highlights;
}

export async function seedPassageHighlights(
  testId: string,
  questions: Array<{
    id: string;
    start: number;
    end: number;
    component: string;
  }>,
  passages: Array<{ id: string; part: string; contentJSONString: string }>,
) {
  const highlights: Array<{
    id: string;
    testId: string;
    questionId: string;
    questionNumber: number;
    passageId: string;
    startPos: number;
    endPos: number;
    highlightedText: string;
    nodePath: number[];
  }> = [];

  // Get reading questions only
  const readingQuestions = questions.filter((q) => q.component === "reading");

  // Get reading passages
  const readingPassages = passages.filter(
    (p) => p.part === "1" || p.part === "2" || p.part === "3",
  );

  for (const question of readingQuestions) {
    // Determine which passage this question relates to based on question range
    let passageIndex = 0;
    if (question.start >= 1 && question.end <= 10) {
      passageIndex = 0; // Passage 1
    } else if (question.start >= 11 && question.end <= 20) {
      passageIndex = 1; // Passage 2
    } else if (question.start >= 21 && question.end <= 30) {
      passageIndex = 2; // Passage 3
    }

    const passage = readingPassages[passageIndex];
    if (!passage) continue;

    // Parse passage content to get paragraph structure
    let paragraphs: string[] = [];
    try {
      const content = JSON.parse(passage.contentJSONString);
      if (content.content && Array.isArray(content.content)) {
        // Extract text from each paragraph
        paragraphs = content.content
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .map((node: any) => {
            if (node.content && Array.isArray(node.content)) {
              return (
                node.content
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  .map((textNode: any) => textNode.text || "")
                  .join(" ")
              );
            }
            return node.text || "";
          })
          .filter((text: string) => text.trim().length > 0); // Filter out empty paragraphs
      }
    } catch (error) {
      console.warn(
        `Failed to parse passage content for passage ${passage.part}`,
      );
      paragraphs = ["Sample paragraph text for highlighting demonstration."];
    }

    console.log(`Passage ${passage.part} has ${paragraphs.length} paragraphs`);

    // Generate highlights based on question type
    if (question.start >= 1 && question.end <= 10) {
      // First reading question group (1-10) - generate highlights across paragraphs
      const highlightsPerParagraph = Math.ceil(10 / paragraphs.length);

      for (let paraIndex = 0; paraIndex < paragraphs.length; paraIndex++) {
        const paragraphText = paragraphs[paraIndex];
        const paragraphHighlights = generateRandomHighlights(
          paragraphText,
          highlightsPerParagraph,
        );

        for (let i = 0; i < paragraphHighlights.length; i++) {
          const highlight = paragraphHighlights[i];
          const questionNumber =
            question.start + paraIndex * highlightsPerParagraph + i;

          if (questionNumber <= question.end) {
            highlights.push({
              id: uuidv4(),
              testId,
              questionId: question.id,
              questionNumber,
              passageId: passage.id,
              startPos: highlight.startPos,
              endPos: highlight.endPos,
              highlightedText: highlight.highlightedText,
              nodePath: [paraIndex, 0], // [paragraphIndex, textNodeIndex]
            });
          }
        }
      }
    } else {
      // Other reading questions - generate 1-3 random highlights across paragraphs
      const highlightCount = Math.floor(Math.random() * 3) + 1;

      for (let i = 0; i < highlightCount; i++) {
        // Randomly select a paragraph for each highlight
        const paraIndex = Math.floor(Math.random() * paragraphs.length);
        const paragraphText = paragraphs[paraIndex];

        const paragraphHighlights = generateRandomHighlights(
          paragraphText,
          1, // Generate 1 highlight per paragraph
        );

        if (paragraphHighlights.length > 0) {
          const highlight = paragraphHighlights[0];
          highlights.push({
            id: uuidv4(),
            testId,
            questionId: question.id,
            questionNumber: question.start,
            passageId: passage.id,
            startPos: highlight.startPos,
            endPos: highlight.endPos,
            highlightedText: highlight.highlightedText,
            nodePath: [paraIndex, 0], // [paragraphIndex, textNodeIndex]
          });
        }
      }
    }
  }

  console.log("🎯 Creating passage segment highlights...");
  const insertedHighlights =
    highlights.length > 0
      ? await db.insert(passageHighlight).values(highlights).returning()
      : [];

  console.log(
    `✅ Created ${insertedHighlights.length} passage segment highlights`,
  );
  return insertedHighlights;
}
