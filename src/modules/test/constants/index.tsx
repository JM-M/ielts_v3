import { Test } from "../types";

export const INIT_TEST: Test = {
  id: "1",
  name: "Test 1",
  type: "full_test",
  questions: [
    // Completion question moved to start (1-10)
    {
      id: "1",
      component: "listening" as const,
      part: "1",
      groupId: "1",
      text: '<p>Question 1 <span data-gap="true" /></p>',
      start: 1,
      end: 10,
    },
    ...Array.from({ length: 30 }, (_, index) => {
      const part = (Math.floor(index / 10) + 2).toString(); // Adjusted part numbers
      const groupId = (Math.floor(index / 5) + 2).toString(); // Adjusted group IDs
      const number = index + 11; // Adjusted question numbers
      return {
        id: (index + 11).toString(), // Adjusted IDs
        component: "listening" as const,
        part,
        groupId,
        text: '<p>Question 1 <span data-gap="true" /></p>',
        start: number,
        end: number,
      };
    }),
  ],
  groups: [
    // Completion group moved to start
    {
      id: "1",
      component: "listening" as const,
      type: "completion" as const,
      title: "Group 1",
      instructions: "Instructions for Group 1",
      matchOptions: [],
      start: 1,
      end: 10,
    },
    ...Array.from({ length: 6 }, (_, index) => {
      return {
        id: (index + 2).toString(), // Adjusted group IDs
        component: "listening" as const,
        type: "yes_no" as const,
        title: `Group ${index + 2}`,
        instructions: `Instructions for Group ${index + 2}`,
        matchOptions: [],
        start: (index + 1) * 5 + 6, // Adjusted start numbers
        end: (index + 1) * 5 + 10, // Adjusted end numbers
      };
    }),
  ],
};
