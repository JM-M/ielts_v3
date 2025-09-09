import { db } from "@/db";
import { test, testSession } from "@/db/schema/test";

export async function seedTests() {
  // Create a single test
  // const testId = uuidv4();
  const testId = "2a7ac609-3959-4f4f-b46c-0e876a4e5d8e";
  console.log(`📝 Creating test with ID: ${testId}`);

  const [insertedTest] = testId
    ? await db
        .insert(test)
        .values({
          id: testId,
          name: "IELTS Practice Test 1",
          type: "full_test",
          allotedTimeSeconds: {
            listening: 30 * 60, // 30 minutes
            reading: 60 * 60, // 60 minutes
            writing: 60 * 60, // 60 minutes
          },
        })
        .returning()
    : [];

  console.log("✅ Test created successfully:", insertedTest.name);
  return insertedTest;
}

export async function seedTestSessions(testId: string, userId: string) {
  // Create a test session for the first user
  const testSessionId = "3b8ac609-3959-4f4f-b46c-0e876a4e5d8e";
  console.log(`🎯 Creating test session with ID: ${testSessionId}`);

  const [insertedTestSession] = await db
    .insert(testSession)
    .values({
      id: testSessionId,
      userId: userId, // Use the first created user
      testId: testId,
    })
    .returning();

  console.log("✅ Test session created successfully for user:", userId);

  return insertedTestSession;
}
