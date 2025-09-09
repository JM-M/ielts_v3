import { v4 as uuidv4 } from "uuid";

export const createListeningQuestions = (
  testId: string,
  groupMap: Map<string, string>,
) => {
  return [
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
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Personal Information" }],
          },
          {
            type: "paragraph",
            content: [{ type: "text", text: "Name: Sadie Jones" }],
          },
          {
            type: "paragraph",
            content: [{ type: "text", text: "Year of birth: 1991" }],
          },
          {
            type: "paragraph",
            content: [{ type: "text", text: "Postcode: " }, { type: "blank" }],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Travelling by bus" }],
          },
          {
            type: "paragraph",
            content: [
              { type: "text", text: "Date of bus journey: " },
              { type: "blank" },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Reason for trip: shopping and visit to the ",
              },
              { type: "blank" },
            ],
          },
          {
            type: "paragraph",
            content: [
              { type: "text", text: "Travelled by bus because cost of " },
              { type: "blank" },
              { type: "text", text: " too high" },
            ],
          },
          {
            type: "paragraph",
            content: [
              { type: "text", text: "Got on bus at " },
              { type: "blank" },
              { type: "text", text: " Street" },
            ],
          },
          {
            type: "paragraph",
            content: [{ type: "text", text: "Complaints about bus service:" }],
          },
          {
            type: "paragraph",
            content: [
              { type: "text", text: "- bus today was " },
              { type: "blank" },
            ],
          },
          {
            type: "paragraph",
            content: [
              { type: "text", text: "- frequency of buses in the " },
              { type: "blank" },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Travelling by car" }],
          },
          {
            type: "paragraph",
            content: [
              { type: "text", text: "Goes to the " },
              { type: "blank" },
              { type: "text", text: " by car" },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Travelling by bicycle" }],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Dislikes travelling by bike in the city centre because of the ",
              },
              { type: "blank" },
            ],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Doesn't own a bike because of a lack of ",
              },
              { type: "blank" },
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
  ];
};
