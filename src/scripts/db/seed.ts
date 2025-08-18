import { config } from "dotenv";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
import { db } from "../../db";
import { user } from "../../db/schema/auth";
import {
  answerKey,
  passage,
  question,
  questionGroup,
  test,
  testSession,
} from "../../db/schema/test";
import { authClient } from "../../lib/auth-client";

// Load environment variables
config({ path: ".env.local" });

async function seedDatabase() {
  console.log("🌱 Starting database seed operation...");

  try {
    // Create users with passwords using better-auth
    console.log("👥 Creating users with passwords...");
    const password = "12345678";

    const userData = [
      {
        name: "John Doe",
        email: "john.doe@example.com",
        emailVerified: true,
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      },
      {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        emailVerified: true,
        image:
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      },
      // {
      //   name: "Mike Johnson",
      //   email: "mike.johnson@example.com",
      //   emailVerified: false,
      //   image: null,
      // },
      // {
      //   name: "Sarah Wilson",
      //   email: "sarah.wilson@example.com",
      //   emailVerified: true,
      //   image:
      //     "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      // },
      // {
      //   name: "Alex Chen",
      //   email: "alex.chen@example.com",
      //   emailVerified: false,
      //   image: null,
      // },
    ];

    // Create users one by one using better-auth signup
    const createdUsers = [];
    for (const userInfo of userData) {
      try {
        console.log(`Creating user: ${userInfo.email}`);

        // Use better-auth to create user with password
        const result = await authClient.signUp.email({
          name: userInfo.name,
          email: userInfo.email,
          password: password,
        });

        if (result.error) {
          console.warn(
            `⚠️ Could not create user ${userInfo.email}: ${result.error.message}`,
          );
          // Fallback: create user manually without password
          const manualUser = await db
            .insert(user)
            .values({
              id: uuidv4(),
              name: userInfo.name,
              email: userInfo.email,
              emailVerified: userInfo.emailVerified,
              image: userInfo.image,
              createdAt: new Date(),
              updatedAt: new Date(),
            })
            .returning();
          createdUsers.push(manualUser[0]);
        } else {
          console.log(`✅ Created user: ${userInfo.email}`);
          // The user was created successfully by better-auth
          // We can fetch it from the database using a simple select
          const dbUser = await db
            .select()
            .from(user)
            .where(eq(user.email, userInfo.email))
            .limit(1);
          if (dbUser.length > 0) {
            createdUsers.push(dbUser[0]);
          }
        }
      } catch (error) {
        console.warn(`⚠️ Error creating user ${userInfo.email}:`, error);
        // Fallback: create user manually
        const manualUser = await db
          .insert(user)
          .values({
            id: uuidv4(),
            name: userInfo.name,
            email: userInfo.email,
            emailVerified: userInfo.emailVerified,
            image: userInfo.image,
            createdAt: new Date(),
            updatedAt: new Date(),
          })
          .returning();
        createdUsers.push(manualUser[0]);
      }
    }

    console.log(`✅ Created ${createdUsers.length} users`);
    console.log(`🔑 All users can now login with password: ${password}`);

    // Create a single test
    // const testId = uuidv4();
    const testId = "2a7ac609-3959-4f4f-b46c-0e876a4e5d8e";
    console.log(`📝 Creating test with ID: ${testId}`);

    const [insertedTest] = await db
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
      .returning();

    console.log("✅ Test created successfully:", insertedTest.name);

    // Create a test session for the first user
    const testSessionId = "3b8ac609-3959-4f4f-b46c-0e876a4e5d8e";
    console.log(`🎯 Creating test session with ID: ${testSessionId}`);

    const [insertedTestSession] = await db
      .insert(testSession)
      .values({
        id: testSessionId,
        userId: createdUsers[0].id, // Use the first created user
        testId: testId,
      })
      .returning();

    console.log(
      "✅ Test session created successfully for user:",
      createdUsers[0].email,
    );

    // Create passages
    const passages = [
      {
        id: uuidv4(),
        testId,
        part: "1",
        title: "Academic Reading Passage 1",
        content:
          "The history of artificial intelligence dates back to ancient times when philosophers first contemplated the nature of human thought and consciousness. The modern era of AI began in the 1950s with the development of the first computer programs designed to simulate human intelligence. These early systems were based on symbolic logic and rule-based reasoning, marking the beginning of what would become a revolutionary field in computer science.",
      },
      {
        id: uuidv4(),
        testId,
        part: "2",
        title: "Academic Reading Passage 2",
        content:
          "Climate change represents one of the most significant challenges facing humanity in the 21st century. Scientific evidence overwhelmingly supports the conclusion that human activities, particularly the burning of fossil fuels, are the primary drivers of global warming. The consequences of climate change include rising sea levels, more frequent extreme weather events, and disruptions to ecosystems worldwide.",
      },
      {
        id: uuidv4(),
        testId,
        part: "3",
        title: "Academic Reading Passage 3",
        content:
          "The development of renewable energy technologies has accelerated dramatically in recent decades, driven by concerns about climate change and energy security. Solar power, wind energy, and other renewable sources now provide a growing share of global electricity generation. These technologies offer the promise of sustainable energy production with minimal environmental impact.",
      },
    ];

    console.log("📚 Creating passages...");
    const insertedPassages = await db
      .insert(passage)
      .values(passages)
      .returning();

    console.log(`✅ Created ${insertedPassages.length} passages`);

    // Create question groups
    const questionGroups = [
      // Reading Group 1: Completion type (questions 1-10)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "completion" as const,
        part: "1",
        title: "Reading Completion Task 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 1,
        end: 10,
      },
      // Reading Group 2: Single MCQ type (questions 11-19)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "single_mcq" as const,
        part: "2",
        title: "Reading Multiple Choice Task 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 11,
        end: 19,
      },
      // Reading Group 3: Single MCQ type (questions 20-26)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "single_mcq" as const,
        part: "3",
        title: "Reading Multiple Choice Task 2",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 20,
        end: 26,
      },
      // Reading Group 3b: Multiple MCQ type (questions 27-30)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "multiple_mcq" as const,
        part: "3",
        title: "Reading Multiple Choice Task 3",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 27,
        end: 30,
      },
      // Reading Group 4: True/False type (questions 31-40)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "true_false" as const,
        part: "4",
        title: "Reading True/False Task 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 31,
        end: 40,
      },
      // Writing Group 1: Academic Writing Task 1
      {
        id: uuidv4(),
        testId,
        component: "writing" as const,
        type: "academic_writing_1" as const,
        part: "1",
        title: "Academic Writing Task 1",
        instruction: {
          completionType: "sentences" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 41, // Changed from 1 to 41
        end: 41, // Changed from 1 to 41
      },
      // Writing Group 2: Academic Writing Task 2
      {
        id: uuidv4(),
        testId,
        component: "writing" as const,
        type: "academic_writing_2" as const,
        part: "2",
        title: "Academic Writing Task 2",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 42, // Changed from 2 to 42
        end: 42, // Changed from 2 to 42
      },
      // Speaking Group 1: Speaking Part 1
      {
        id: uuidv4(),
        testId,
        component: "speaking" as const,
        type: "speaking_part_1" as const,
        part: "1",
        title: "Speaking Part 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 43, // Changed from 1 to 43
        end: 47, // Changed from 5 to 47
      },
      // Speaking Group 2: Speaking Part 2
      {
        id: uuidv4(),
        testId,
        component: "speaking" as const,
        type: "speaking_part_2" as const,
        part: "2",
        title: "Speaking Part 2",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 48, // Changed from 6 to 48
        end: 48, // Changed from 6 to 48
      },
      // Speaking Group 3: Speaking Part 3
      {
        id: uuidv4(),
        testId,
        component: "speaking" as const,
        type: "speaking_part_3" as const,
        part: "3",
        title: "Speaking Part 3",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 49, // Changed from 7 to 49
        end: 51, // Changed from 9 to 51
      },
    ];

    console.log("📋 Creating question groups...");
    const insertedGroups = await db
      .insert(questionGroup)
      .values(questionGroups)
      .returning();

    console.log(`✅ Created ${insertedGroups.length} question groups`);

    // Create a map of group IDs for easy reference
    // Use component + start as key to avoid conflicts between different test components
    const groupMap = new Map(
      insertedGroups.map((group) => [
        `${group.component}_${group.start}`,
        group.id,
      ]),
    );

    // Log the group map for debugging
    console.log("🗺️ Group Map created:");
    for (const [key, id] of groupMap.entries()) {
      console.log(`  ${key} -> ${id}`);
    }

    // Create questions
    const questions = [
      // Reading Completion Questions (1-10)
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("reading_1")!,
        component: "reading" as const,
        contentJSONstring: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "The IELTS listening test is designed to assess your ability to understand ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: " in various contexts. During the test, you will hear ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: " different recordings, each lasting approximately ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: " minutes. The recordings feature speakers with ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: " accents, including British, American, Australian, and ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: ". You will be given time to read the questions before each ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: " begins. The test includes various question types such as ",
                },
                { type: "blank" },
                { type: "text", text: ", multiple choice, and " },
                { type: "blank" },
                {
                  type: "text",
                  text: " questions. It is important to listen carefully and write your answers in ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: " as you hear them. Remember that spelling and ",
                },
                { type: "blank" },
                {
                  type: "text",
                  text: " are crucial for achieving a high score.",
                },
              ],
            },
          ],
        }),
        start: 1,
        end: 10,
      },

      // Reading Single MCQ Questions (11-19)
      ...Array.from({ length: 9 }, (_, index) => {
        const questionNumber = index + 11;
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get("reading_11")!,
          component: "reading" as const,
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: `What is the main purpose of the passage?`,
          }),
          options: [
            {
              id: `${questionNumber}_a`,
              text: "To explain the history of AI",
              value: "a",
            },
            {
              id: `${questionNumber}_b`,
              text: "To discuss modern computer science",
              value: "b",
            },
            {
              id: `${questionNumber}_c`,
              text: "To analyze human consciousness",
              value: "c",
            },
            {
              id: `${questionNumber}_d`,
              text: "To predict future technology",
              value: "d",
            },
          ],
          start: questionNumber,
          end: questionNumber,
        };
      }),

      // Reading Single MCQ Questions (20-26)
      ...Array.from({ length: 7 }, (_, index) => {
        const questionNumber = index + 20;
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get("reading_20")!,
          component: "reading" as const,
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: `Which of the following best describes the author's view on climate change?`,
          }),
          options: [
            {
              id: `${questionNumber}_a`,
              text: "It is a minor concern",
              value: "a",
            },
            {
              id: `${questionNumber}_b`,
              text: "It requires immediate action",
              value: "b",
            },
            {
              id: `${questionNumber}_c`,
              text: "It is exaggerated by scientists",
              value: "c",
            },
            {
              id: `${questionNumber}_d`,
              text: "It will resolve itself naturally",
              value: "d",
            },
          ],
          start: questionNumber,
          end: questionNumber,
        };
      }),

      // Reading Multiple MCQ Questions (27-30)
      ...Array.from({ length: 4 }, (_, index) => {
        const questionNumber = index + 27;
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get("reading_27")!,
          component: "reading" as const,
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: `Which of the following statements are supported by the text?`,
          }),
          options: [
            {
              id: `${questionNumber}_a`,
              text: "Climate change is a significant challenge",
              value: "a",
            },
            {
              id: `${questionNumber}_b`,
              text: "Human activities drive global warming",
              value: "b",
            },
            {
              id: `${questionNumber}_c`,
              text: "Sea levels are rising",
              value: "c",
            },
            {
              id: `${questionNumber}_d`,
              text: "Extreme weather events are increasing",
              value: "d",
            },
          ],
          start: questionNumber,
          end: questionNumber,
        };
      }),

      // Reading True/False Questions (31-40)
      ...Array.from({ length: 10 }, (_, index) => {
        const questionNumber = index + 31;
        const questions = [
          "The modern era of AI began in the 1950s.",
          "Early AI systems were based on symbolic logic.",
          "Computer programs can fully simulate human intelligence.",
          "Rule-based reasoning was a key concept in early AI.",
          "AI development has remained unchanged since the 1950s.",
          "Climate change is primarily caused by natural factors.",
          "Renewable energy technologies are becoming more affordable.",
          "Solar power is the only viable renewable energy source.",
          "Wind energy has no environmental impact.",
          "Fossil fuels will remain the primary energy source indefinitely.",
        ];
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get("reading_31")!,
          component: "reading" as const,
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: questions[index],
          }),
          start: questionNumber,
          end: questionNumber,
        };
      }),

      // Writing Question 1
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("writing_41")!, // Changed from writing_1 to writing_41
        component: "writing" as const,
        contentJSONstring: JSON.stringify({
          type: "simple_text",
          content:
            "Academic Writing Task 1: Describe the information shown in the chart below. You should write at least 150 words.",
        }),
        start: 41,
        end: 41,
      },

      // Writing Question 2
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("writing_42")!, // Changed from writing_2 to writing_42
        component: "writing" as const,
        contentJSONstring: JSON.stringify({
          type: "simple_text",
          content:
            "Academic Writing Task 2: Discuss the advantages and disadvantages of remote work. You should write at least 250 words.",
        }),
        start: 42,
        end: 42,
      },

      // Speaking Questions Part 1 (43-47)
      ...Array.from({ length: 5 }, (_, index) => {
        const questionNumber = index + 43;
        const questions = [
          "Tell me about your hometown.",
          "What do you do for work?",
          "Do you enjoy reading?",
          "What's your favorite type of music?",
          "How do you spend your weekends?",
        ];
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get("speaking_43")!, // Changed from speaking_1 to speaking_43
          component: "speaking" as const,
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: questions[index],
          }),
          start: questionNumber,
          end: questionNumber,
          audioUrl: `https://example.com/speaking-${questionNumber}.mp3`,
        };
      }),

      // Speaking Question Part 2 (48)
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("speaking_48")!, // Changed from speaking_6 to speaking_48
        component: "speaking" as const,
        contentJSONstring: JSON.stringify({
          type: "simple_text",
          content:
            "Describe a place you would like to visit. You should say: where it is, when you would like to go there, what you would do there, and explain why you would like to visit this place.",
        }),
        start: 48,
        end: 48,
        audioUrl: "https://example.com/speaking-48.mp3",
      },

      // Speaking Questions Part 3 (49-51)
      ...Array.from({ length: 3 }, (_, index) => {
        const questionNumber = index + 49;
        const questions = [
          "What are the benefits of traveling to different countries?",
          "How has tourism changed in recent years?",
          "Do you think people should travel more or less?",
        ];
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get("speaking_49")!, // Changed from speaking_7 to speaking_49
          component: "speaking" as const,
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: questions[index],
          }),
          start: questionNumber,
          end: questionNumber,
          audioUrl: `https://example.com/speaking-${questionNumber}.mp3`,
        };
      }),
    ];

    console.log("❓ Creating questions...");
    const insertedQuestions = await db
      .insert(question)
      .values(questions)
      .returning();

    console.log(`✅ Created ${insertedQuestions.length} questions`);

    // Create answer keys
    console.log("🔑 Creating answer keys...");

    const answerKeys: any[] = [];

    // Create a map of group IDs to question types for easy reference
    const groupTypeMap = new Map(
      insertedGroups.map((group) => [group.id, group.type]),
    );

    // Iterate through each question and create answer keys based on their start/end ranges
    for (const question of insertedQuestions) {
      const questionCount = question.end - question.start + 1;
      const questionType = groupTypeMap.get(question.groupId);

      if (!questionType) {
        console.warn(
          `⚠️ No question type found for question ${question.id} with group ${question.groupId}`,
        );
        continue; // Skip this question if no type is found
      }

      if (questionCount === 1) {
        // Single question - create one answer key
        const answerKey = createAnswerKeyForQuestion(
          question,
          question.start,
          questionType,
        );
        answerKeys.push(answerKey);
      } else {
        // Multiple questions - create answer keys for each question number in the range
        for (let i = 0; i < questionCount; i++) {
          const questionNumber = question.start + i;
          const answerKey = createAnswerKeyForQuestion(
            question,
            questionNumber,
            questionType,
          );
          answerKeys.push(answerKey);
        }
      }
    }

    const insertedAnswerKeys = await db
      .insert(answerKey)
      .values(answerKeys)
      .returning();

    console.log(`✅ Created ${insertedAnswerKeys.length} answer keys`);

    console.log("🎉 Database seeding completed successfully!");
    console.log(`📊 Summary:`);
    console.log(`   - Test: ${insertedTest.name}`);
    console.log(
      `   - Test Session: ${insertedTestSession.id} for user ${createdUsers[0].email}`,
    );
    console.log(`   - Passages: ${insertedPassages.length}`);
    console.log(`   - Question Groups: ${insertedGroups.length}`);
    console.log(`   - Questions: ${insertedQuestions.length}`);
    console.log(`   - Answer Keys: ${insertedAnswerKeys.length}`);
  } catch (error) {
    console.error("❌ Error during database seeding:", error);
    throw error;
  }
}

// Helper function to create answer key for a specific question
function createAnswerKeyForQuestion(
  question: any,
  questionNumber: number,
  questionType: string,
) {
  const { id: questionId, testId } = question;

  // Determine correct answers based on question type
  let correctAnswers: string[] = [];

  switch (questionType) {
    case "completion":
      // For completion questions, provide sample answers
      const sampleAnswers = [
        "spoken",
        "four",
        "thirty",
        "various",
        "Canadian",
        "recording",
        "completion",
        "neatly",
        "grammar",
        "sample",
      ];
      const answerIndex = (questionNumber - 1) % sampleAnswers.length;
      correctAnswers = [sampleAnswers[answerIndex]];
      break;

    case "single_mcq":
      // For single MCQ, default to option "a"
      correctAnswers = ["a"];
      break;

    case "multiple_mcq":
      // For multiple MCQ, all options are correct
      correctAnswers = ["a", "b", "c", "d"];
      break;

    case "true_false":
      // For true/false, alternate between true and false
      correctAnswers = [questionNumber % 2 === 0 ? "true" : "false"];
      break;

    case "academic_writing_1":
    case "academic_writing_2":
    case "speaking_part_1":
    case "speaking_part_2":
    case "speaking_part_3":
      // For writing and speaking tasks, use placeholder
      correctAnswers = ["assessment_required"];
      break;

    default:
      correctAnswers = ["sample_answer"];
  }

  return {
    id: uuidv4(),
    testId,
    questionId,
    questionNumber,
    correctAnswers,
    type: questionType,
  };
}

// Run the script
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log("🎉 Database seeding completed successfully!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Database seeding failed:", error);
      process.exit(1);
    });
}
