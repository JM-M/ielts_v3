import { v4 as uuidv4 } from "uuid";

export const createWritingQuestions = (
  testId: string,
  groupMap: Map<string, string>,
) => {
  return [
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
  ];
};
