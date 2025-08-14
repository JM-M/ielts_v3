import { config } from "dotenv";
import { v4 as uuidv4 } from "uuid";
import { db } from "../../db";
import { passage, question, questionGroup, test } from "../../db/schema/test";

// Load environment variables
config({ path: ".env.local" });

async function seedDatabase() {
  console.log("🌱 Starting database seed operation...");

  try {
    // Create a single test
    const testId = uuidv4();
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
        title: "Reading Completion Task 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 1,
        end: 10,
      },
      // Reading Group 2: Single MCQ type (questions 11-15)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "single_mcq" as const,
        title: "Reading Multiple Choice Task 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 11,
        end: 15,
      },
      // Reading Group 3: True/False type (questions 16-20)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "true_false" as const,
        title: "Reading True/False Task 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 16,
        end: 20,
      },
      // Reading Group 4: Multiple MCQ type (questions 21-25)
      {
        id: uuidv4(),
        testId,
        component: "reading" as const,
        type: "multiple_mcq" as const,
        title: "Reading Multiple Choice Task 2",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 21,
        end: 25,
      },
      // Writing Group 1: Academic Writing Task 1
      {
        id: uuidv4(),
        testId,
        component: "writing" as const,
        type: "academic_writing_1" as const,
        title: "Academic Writing Task 1",
        instruction: {
          completionType: "sentences" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 1,
        end: 1,
      },
      // Writing Group 2: Academic Writing Task 2
      {
        id: uuidv4(),
        testId,
        component: "writing" as const,
        type: "academic_writing_2" as const,
        title: "Academic Writing Task 2",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 2,
        end: 2,
      },
      // Speaking Group 1: Speaking Part 1
      {
        id: uuidv4(),
        testId,
        component: "speaking" as const,
        type: "speaking_part_1" as const,
        title: "Speaking Part 1",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 1,
        end: 5,
      },
      // Speaking Group 2: Speaking Part 2
      {
        id: uuidv4(),
        testId,
        component: "speaking" as const,
        type: "speaking_part_2" as const,
        title: "Speaking Part 2",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 6,
        end: 6,
      },
      // Speaking Group 3: Speaking Part 3
      {
        id: uuidv4(),
        testId,
        component: "speaking" as const,
        type: "speaking_part_3" as const,
        title: "Speaking Part 3",
        instruction: {
          completionType: "notes" as const,
          completionValueType: "one_word" as const,
        },
        matchOptions: [],
        start: 7,
        end: 9,
      },
    ];

    console.log("📋 Creating question groups...");
    const insertedGroups = await db
      .insert(questionGroup)
      .values(questionGroups)
      .returning();

    console.log(`✅ Created ${insertedGroups.length} question groups`);

    // Create a map of group IDs for easy reference
    const groupMap = new Map(
      insertedGroups.map((group) => [group.start, group.id]),
    );

    // Create questions
    const questions = [
      // Reading Completion Questions (1-10)
      ...Array.from({ length: 10 }, (_, index) => {
        const questionNumber = index + 1;
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get(1)!,
          component: "reading" as const,
          part: "1",
          contentJSONstring: JSON.stringify({
            type: "doc",
            content: [
              {
                type: "paragraph",
                content: [
                  { type: "text", text: "The history of " },
                  { type: "blank" },
                  { type: "text", text: " dates back to ancient times when " },
                  { type: "blank" },
                  { type: "text", text: " first discovered its properties." },
                ],
              },
            ],
          }),
          start: questionNumber,
          end: questionNumber,
        };
      }),

      // Reading Single MCQ Questions (11-15)
      ...Array.from({ length: 5 }, (_, index) => {
        const questionNumber = index + 11;
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get(11)!,
          component: "reading" as const,
          part: "2",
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

      // Reading True/False Questions (16-20)
      ...Array.from({ length: 5 }, (_, index) => {
        const questionNumber = index + 16;
        const questions = [
          "The modern era of AI began in the 1950s.",
          "Early AI systems were based on symbolic logic.",
          "Computer programs can fully simulate human intelligence.",
          "Rule-based reasoning was a key concept in early AI.",
          "AI development has remained unchanged since the 1950s.",
        ];
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get(16)!,
          component: "reading" as const,
          part: "2",
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: questions[index],
          }),
          start: questionNumber,
          end: questionNumber,
        };
      }),

      // Reading Multiple MCQ Questions (21-25)
      ...Array.from({ length: 5 }, (_, index) => {
        const questionNumber = index + 21;
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get(21)!,
          component: "reading" as const,
          part: "3",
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

      // Writing Question 1
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get(1)!,
        component: "writing" as const,
        part: "1",
        contentJSONstring: JSON.stringify({
          type: "simple_text",
          content:
            "Academic Writing Task 1: Describe the information shown in the chart below. You should write at least 150 words.",
        }),
        start: 1,
        end: 1,
      },

      // Writing Question 2
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get(2)!,
        component: "writing" as const,
        part: "2",
        contentJSONstring: JSON.stringify({
          type: "simple_text",
          content:
            "Academic Writing Task 2: Discuss the advantages and disadvantages of remote work. You should write at least 250 words.",
        }),
        start: 2,
        end: 2,
      },

      // Speaking Questions Part 1 (1-5)
      ...Array.from({ length: 5 }, (_, index) => {
        const questionNumber = index + 1;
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
          groupId: groupMap.get(1)!,
          component: "speaking" as const,
          part: "1",
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: questions[index],
          }),
          start: questionNumber,
          end: questionNumber,
          audioUrl: `https://example.com/speaking-${questionNumber}.mp3`,
        };
      }),

      // Speaking Question Part 2 (6)
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get(6)!,
        component: "speaking" as const,
        part: "2",
        contentJSONstring: JSON.stringify({
          type: "simple_text",
          content:
            "Describe a place you would like to visit. You should say: where it is, when you would like to go there, what you would do there, and explain why you would like to visit this place.",
        }),
        start: 6,
        end: 6,
        audioUrl: "https://example.com/speaking-6.mp3",
      },

      // Speaking Questions Part 3 (7-9)
      ...Array.from({ length: 3 }, (_, index) => {
        const questionNumber = index + 7;
        const questions = [
          "What are the benefits of traveling to different countries?",
          "How has tourism changed in recent years?",
          "Do you think people should travel more or less?",
        ];
        return {
          id: uuidv4(),
          testId,
          groupId: groupMap.get(7)!,
          component: "speaking" as const,
          part: "3",
          contentJSONstring: JSON.stringify({
            type: "simple_text",
            content: questions[index],
          }),
          start: questionNumber,
          end: questionNumber,
          audioUrl: "https://example.com/speaking-7.mp3",
        };
      }),
    ];

    console.log("❓ Creating questions...");
    const insertedQuestions = await db
      .insert(question)
      .values(questions)
      .returning();

    console.log(`✅ Created ${insertedQuestions.length} questions`);

    console.log("🎉 Database seeding completed successfully!");
    console.log(`📊 Summary:`);
    console.log(`   - Test: ${insertedTest.name}`);
    console.log(`   - Passages: ${insertedPassages.length}`);
    console.log(`   - Question Groups: ${insertedGroups.length}`);
    console.log(`   - Questions: ${insertedQuestions.length}`);
  } catch (error) {
    console.error("❌ Error during database seeding:", error);
    throw error;
  }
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
