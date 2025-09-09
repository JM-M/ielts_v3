import { v4 as uuidv4 } from "uuid";

export const createSpeakingQuestions = (
  testId: string,
  groupMap: Map<string, string>,
) => {
  return [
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
};
