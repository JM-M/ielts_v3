import { db } from "@/db";
import { question } from "@/db/schema/test";
import { v4 as uuidv4 } from "uuid";

export async function seedQuestions(
  testId: string,
  groupMap: Map<string, string>,
) {
  // Create questions
  const questions = [
    // Reading Completion Questions (1-10)
    {
      id: uuidv4(),
      testId,
      groupId: groupMap.get("reading_1")!,
      component: "reading" as const,
      contentJSONString: JSON.stringify({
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
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "What is the main purpose of the passage?",
                },
              ],
            },
          ],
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
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Which of the following best describes the author's view on climate change?",
                },
              ],
            },
          ],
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
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Which of the following statements are supported by the text?",
                },
              ],
            },
          ],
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
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: questions[index],
                },
              ],
            },
          ],
        }),
        start: questionNumber,
        end: questionNumber,
      };
    }),

    // Listening Completion Questions (1-10)
    {
      id: uuidv4(),
      testId,
      groupId: groupMap.get("listening_1")!,
      component: "listening" as const,
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "The university library is located on the ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " floor of the main building. It is open from ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " AM to ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " PM on weekdays. Students need to bring their ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " to access the facilities. The library has over ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " books and ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " journals. There are ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " study rooms available for group work. The ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " section is on the ground floor, and the ",
              },
              { type: "blank" },
              {
                type: "text",
                text: " area is open 24 hours for students.",
              },
            ],
          },
        ],
      }),
      start: 1,
      end: 10,
    },

    // Listening Single MCQ Questions (11-19)
    ...Array.from({ length: 9 }, (_, index) => {
      const questionNumber = index + 11;
      return {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("listening_11")!,
        component: "listening" as const,
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "What is the main topic of the lecture?",
                },
              ],
            },
          ],
        }),
        options: [
          {
            id: `${questionNumber}_a`,
            text: "Environmental conservation",
            value: "a",
          },
          {
            id: `${questionNumber}_b`,
            text: "Economic development",
            value: "b",
          },
          {
            id: `${questionNumber}_c`,
            text: "Social media impact",
            value: "c",
          },
          {
            id: `${questionNumber}_d`,
            text: "Educational technology",
            value: "d",
          },
        ],
        start: questionNumber,
        end: questionNumber,
      };
    }),

    // Listening Single MCQ Questions (20-26)
    ...Array.from({ length: 7 }, (_, index) => {
      const questionNumber = index + 20;
      return {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("listening_20")!,
        component: "listening" as const,
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "What does the speaker recommend for improving study habits?",
                },
              ],
            },
          ],
        }),
        options: [
          {
            id: `${questionNumber}_a`,
            text: "Studying longer hours",
            value: "a",
          },
          {
            id: `${questionNumber}_b`,
            text: "Taking regular breaks",
            value: "b",
          },
          {
            id: `${questionNumber}_c`,
            text: "Using only digital resources",
            value: "c",
          },
          {
            id: `${questionNumber}_d`,
            text: "Avoiding group study",
            value: "d",
          },
        ],
        start: questionNumber,
        end: questionNumber,
      };
    }),

    // Listening Multiple MCQ Questions (27-30)
    ...Array.from({ length: 4 }, (_, index) => {
      const questionNumber = index + 27;
      return {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("listening_27")!,
        component: "listening" as const,
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: "Which of the following facilities are mentioned in the campus tour?",
                },
              ],
            },
          ],
        }),
        options: [
          {
            id: `${questionNumber}_a`,
            text: "Student cafeteria",
            value: "a",
          },
          {
            id: `${questionNumber}_b`,
            text: "Sports complex",
            value: "b",
          },
          {
            id: `${questionNumber}_c`,
            text: "Medical center",
            value: "c",
          },
          {
            id: `${questionNumber}_d`,
            text: "Computer lab",
            value: "d",
          },
        ],
        start: questionNumber,
        end: questionNumber,
      };
    }),

    // Listening True/False Questions (31-40)
    ...Array.from({ length: 10 }, (_, index) => {
      const questionNumber = index + 31;
      const questions = [
        "The university was founded in 1965.",
        "All students must live on campus during their first year.",
        "The library is closed on weekends.",
        "There is a shuttle bus service to the city center.",
        "The campus has its own medical clinic.",
        "Students can access the gym 24 hours a day.",
        "The cafeteria serves vegetarian options.",
        "Parking is free for all students.",
        "There are study abroad programs available.",
        "The university has partnerships with local businesses.",
      ];
      return {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("listening_31")!,
        component: "listening" as const,
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: questions[index],
                },
              ],
            },
          ],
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
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Academic Writing Task 1: Describe the information shown in the chart below. You should write at least 150 words.",
              },
            ],
          },
        ],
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
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Academic Writing Task 2: Discuss the advantages and disadvantages of remote work. You should write at least 250 words.",
              },
            ],
          },
        ],
      }),
      start: 2,
      end: 2,
    },

    // Speaking Questions Part 1 (1)
    ...Array.from({ length: 1 }, (_, index) => {
      const questionNumber = index + 1;
      const questions = ["Tell me about your hometown."];
      return {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("speaking_1")!,
        component: "speaking" as const,
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: questions[index],
                },
              ],
            },
          ],
        }),
        start: questionNumber,
        end: questionNumber,
        audioUrl: `https://milvus-1.s3.us-east-1.amazonaws.com/speaking-1.mp3`,
      };
    }),

    // Speaking Question Part 2 (2)
    {
      id: uuidv4(),
      testId,
      groupId: groupMap.get("speaking_2")!,
      component: "speaking" as const,
      contentJSONString: JSON.stringify({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Describe a place you would like to visit. You should say: where it is, when you would like to go there, what you would do there, and explain why you would like to visit this place.",
              },
            ],
          },
        ],
      }),
      start: 2,
      end: 2,
      audioUrl: "https://milvus-1.s3.us-east-1.amazonaws.com/speaking-2.mp3",
    },

    // Speaking Questions Part 3 (3-4)
    ...Array.from({ length: 2 }, (_, index) => {
      const questionNumber = index + 3;
      const questions = [
        "What are the benefits of traveling to different countries?",
        "How has tourism changed in recent years?",
      ];
      return {
        id: uuidv4(),
        testId,
        groupId: groupMap.get("speaking_3")!,
        component: "speaking" as const,
        contentJSONString: JSON.stringify({
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [
                {
                  type: "text",
                  text: questions[index],
                },
              ],
            },
          ],
        }),
        start: questionNumber,
        end: questionNumber,
        audioUrl: `https://milvus-1.s3.us-east-1.amazonaws.com/speaking-${index + 3}.mp3`,
      };
    }),
  ];

  console.log("❓ Creating questions...");
  const insertedQuestions = await db
    .insert(question)
    .values(questions)
    .returning();

  console.log(`✅ Created ${insertedQuestions.length} questions`);
  return insertedQuestions;
}
