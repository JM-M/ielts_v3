import { db } from "@/db";
import { recording } from "@/db/schema/test";

export async function seedRecordings(testId: string) {
  console.log("🎵 Creating recordings...");

  const recordingsData = [
    {
      testId,
      part: "1",
      audioUrl:
        "https://milvus-1.s3.us-east-1.amazonaws.com/C+18+section1-part1%5B%40cambridge_library%5D.mp3",
    },
    {
      testId,
      part: "2",
      audioUrl:
        "https://milvus-1.s3.us-east-1.amazonaws.com/C+18+section1-part2%5B%40cambridge_library%5D.mp3",
    },
    {
      testId,
      part: "3",
      audioUrl:
        "https://milvus-1.s3.us-east-1.amazonaws.com/C+18+section1-part3%5B%40cambridge_library%5D.mp3",
    },
    {
      testId,
      part: "4",
      audioUrl:
        "https://milvus-1.s3.us-east-1.amazonaws.com/C+18+section1-part4%5B%40cambridge_library%5D.mp3",
    },
  ];

  const insertedRecordings =
    recordingsData.length > 0
      ? await db.insert(recording).values(recordingsData).returning()
      : [];

  console.log(
    `✅ Created ${insertedRecordings.length} recordings successfully`,
  );

  // Log each recording for debugging
  insertedRecordings.forEach((rec) => {
    console.log(`   - ${rec.part}: ${rec.audioUrl}`);
  });

  return insertedRecordings;
}
