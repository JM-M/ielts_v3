import { v4 as uuidv4 } from "uuid";

export const createWritingQuestions = (
  testId: string,
  groupMap: Map<string, string>,
) => {
  return [
    // Writing Question 1
    // {
    //   id: uuidv4(),
    //   testId,
    //   groupId: groupMap.get("writing_1")!,
    //   component: "writing" as const,
    //   contentJSONString: JSON.stringify({
    //     type: "doc",
    //     content: [
    //       {
    //         type: "paragraph",
    //         content: [
    //           {
    //             type: "text",
    //             text: "Academic Writing Task 1: Describe the information shown in the chart below. You should write at least 150 words.",
    //           },
    //         ],
    //       },
    //     ],
    //   }),
    //   start: 1,
    //   end: 1,
    // },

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
                text: "In many countries, people are now living longer than ever before. Some people say an ageing population problems for governments. Other people think there are benefits if society has more elderly people. To what extent do the advantages of having an ageing population outweigh the disadvantages?",
              },
            ],
          },
        ],
      }),
      start: 2,
      end: 2,
    },
  ];
};
