import { db } from "@/db";
import { recording } from "@/db/schema/test";

export async function seedRecordings(testId: string) {
  console.log("🎵 Creating recordings...");

  const recordingsData = [
    {
      testId,
      part: "1",
      audioUrl: "https://milvus-1.s3.us-east-1.amazonaws.com/speaking-1.mp3",
    },
    {
      testId,
      part: "2",
      audioUrl: "https://milvus-1.s3.us-east-1.amazonaws.com/speaking-2.mp3",
    },
    {
      testId,
      part: "3",
      audioUrl: "https://milvus-1.s3.us-east-1.amazonaws.com/speaking-3.mp3",
    },
    {
      testId,
      part: "4",
      audioUrl: "https://milvus-1.s3.us-east-1.amazonaws.com/speaking-4.mp3",
    },
  ];

  const insertedRecordings = await db
    .insert(recording)
    .values(recordingsData)
    .returning();

  console.log(
    `✅ Created ${insertedRecordings.length} recordings successfully`,
  );

  // Log each recording for debugging
  insertedRecordings.forEach((rec) => {
    console.log(`   - ${rec.part}: ${rec.audioUrl}`);
  });

  return insertedRecordings;
}
