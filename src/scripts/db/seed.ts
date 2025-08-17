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
        start: 1,
        end: 1,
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
        start: 2,
        end: 2,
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
        start: 1,
        end: 5,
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
        start: 6,
        end: 6,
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
        groupId: groupMap.get("writing_1")!,
        component: "writing" as const,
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
        groupId: groupMap.get("writing_2")!,
        component: "writing" as const,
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
          groupId: groupMap.get("speaking_1")!,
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

      // Speaking Question Part 2 (6)
      {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("speaking_6")!,
        component: "speaking" as const,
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
          groupId: groupMap.get("speaking_7")!,
          component: "speaking" as const,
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
