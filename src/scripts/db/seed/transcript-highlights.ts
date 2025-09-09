import { db } from "@/db";
import { transcriptHighlight } from "@/db/schema/test";
import { v4 as uuidv4 } from "uuid";

// Helper function to generate random time segments for audio transcripts
function generateRandomTimeHighlights(
  maxDuration: number, // Maximum duration in seconds
  count: number,
): Array<{
  start_time: number;
  end_time: number;
}> {
  const highlights: Array<{
    start_time: number;
    end_time: number;
  }> = [];

  for (let i = 0; i < count; i++) {
    // Generate random start time between 0 and min(maxDuration - 10, 190) to ensure end_time stays below 200
    const maxStart = Math.min(Math.max(0, maxDuration - 10), 190);
    const start_time = Math.floor(Math.random() * maxStart);

    // Generate random end time between start_time + 5 and min(maxDuration, 200)
    const minEnd = start_time + 5; // Ensure minimum highlight duration of 5 seconds
    const maxEnd = Math.min(maxDuration, start_time + 15, 200); // Maximum highlight duration of 15 seconds, capped at 200
    const end_time = Math.floor(Math.random() * (maxEnd - minEnd + 1)) + minEnd;

    // Validate that start_time is less than end_time and both are below 200
    if (start_time >= end_time || start_time >= 200 || end_time >= 200) {
      console.warn(
        `Invalid time range detected: start_time (${start_time}) >= end_time (${end_time}) or time >= 200, regenerating...`,
      );
      i--; // Retry this iteration
      continue;
    }

    highlights.push({
      start_time,
      end_time,
    });
  }

  return highlights;
}

// Validation function to ensure all highlights have valid time ranges
function validateTimeRanges(
  highlights: Array<{
    id: string;
    testId: string;
    questionId: string;
    questionNumber: number;
    recordingId: string;
    start_time: number;
    end_time: number;
  }>,
): Array<{
  id: string;
  testId: string;
  questionId: string;
  questionNumber: number;
  recordingId: string;
  start_time: number;
  end_time: number;
}> {
  return highlights.filter((highlight) => {
    if (highlight.start_time >= highlight.end_time) {
      console.warn(
        `Invalid highlight time range: start_time (${highlight.start_time}) >= end_time (${highlight.end_time})`,
      );
      return false;
    }
    if (highlight.start_time >= 200 || highlight.end_time >= 200) {
      console.warn(
        `Invalid highlight time: start_time (${highlight.start_time}) or end_time (${highlight.end_time}) >= 200`,
      );
      return false;
    }
    return true;
  });
}

export async function seedTranscriptHighlights(
  testId: string,
  questions: Array<{
    id: string;
    start: number;
    end: number;
    component: string;
  }>,
  recordings: Array<{ id: string; part: string; audioUrl: string }>,
) {
  const highlights: Array<{
    id: string;
    testId: string;
    questionId: string;
    questionNumber: number;
    recordingId: string;
    start_time: number;
    end_time: number;
  }> = [];

  // Get listening questions only
  const listeningQuestions = questions.filter(
    (q) => q.component === "listening",
  );

  // Get listening recordings
  const listeningRecordings = recordings.filter(
    (r) => r.part === "1" || r.part === "2" || r.part === "3" || r.part === "4",
  );

  // Define typical durations for each listening part (in seconds)
  const partDurations: Record<string, number> = {
    "1": 300, // Part 1: ~5 minutes
    "2": 300, // Part 2: ~5 minutes
    "3": 300, // Part 3: ~5 minutes
    "4": 300, // Part 4: ~5 minutes
  };

  for (const question of listeningQuestions) {
    // Determine which recording this question relates to based on question range
    let recordingIndex = 0;
    if (question.start >= 1 && question.end <= 10) {
      recordingIndex = 0; // Recording 1
    } else if (question.start >= 11 && question.end <= 20) {
      recordingIndex = 1; // Recording 2
    } else if (question.start >= 21 && question.end <= 30) {
      recordingIndex = 2; // Recording 3
    } else if (question.start >= 31 && question.end <= 40) {
      recordingIndex = 3; // Recording 4
    }

    const recording = listeningRecordings[recordingIndex];
    if (!recording) continue;

    const maxDuration = partDurations[recording.part] || 300;

    // Generate highlights based on question type
    if (question.start >= 1 && question.end <= 10) {
      // First listening question group (1-10) - generate highlights for each question number
      for (
        let questionNumber = question.start;
        questionNumber <= question.end;
        questionNumber++
      ) {
        const timeHighlights = generateRandomTimeHighlights(maxDuration, 1);

        if (timeHighlights.length > 0) {
          const highlight = timeHighlights[0];
          highlights.push({
            id: uuidv4(),
            testId,
            questionId: question.id,
            questionNumber,
            recordingId: recording.id,
            start_time: highlight.start_time,
            end_time: highlight.end_time,
          });
        }
      }
    } else {
      // Other listening questions - generate 1-2 random highlights
      const highlightCount = Math.floor(Math.random() * 2) + 1;

      for (let i = 0; i < highlightCount; i++) {
        const timeHighlights = generateRandomTimeHighlights(maxDuration, 1);

        if (timeHighlights.length > 0) {
          const highlight = timeHighlights[0];
          highlights.push({
            id: uuidv4(),
            testId,
            questionId: question.id,
            questionNumber: question.start,
            recordingId: recording.id,
            start_time: highlight.start_time,
            end_time: highlight.end_time,
          });
        }
      }
    }
  }

  // Validate all highlights before insertion
  const validHighlights = validateTimeRanges(highlights);

  if (validHighlights.length !== highlights.length) {
    console.warn(
      `⚠️  Filtered out ${highlights.length - validHighlights.length} invalid highlights`,
    );
  }

  console.log("🎯 Creating transcript highlights...");
  const insertedHighlights =
    validHighlights.length > 0
      ? await db.insert(transcriptHighlight).values(validHighlights).returning()
      : [];

  console.log(`✅ Created ${insertedHighlights.length} transcript highlights`);
  return insertedHighlights;
}
