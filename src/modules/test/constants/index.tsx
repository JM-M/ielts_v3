import { Test } from "../types";

export const INIT_TEST: Test = {
  id: "1",
  name: "Test 1",
  type: "full_test",
  questions: [
    // Listening questions (1-40)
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
    // Reading questions (same start/end as listening but different component)
    // Reading completion question (1-10)
    {
      id: "41",
      component: "reading" as const,
      part: "1",
      groupId: "reading_1",
      text: '<p>Reading Question 1 <span data-gap="true" /></p>',
      start: 1,
      end: 10,
    },
    ...Array.from({ length: 30 }, (_, index) => {
      const part = (Math.floor(index / 10) + 2).toString(); // Adjusted part numbers
      const groupId = (Math.floor(index / 5) + 2).toString(); // Adjusted group IDs
      const number = index + 11; // Same numbering as listening
      return {
        id: (index + 51).toString(), // Different IDs to avoid conflicts
        component: "reading" as const,
        part,
        groupId: `reading_${groupId}`,
        text: '<p>Reading Question 1 <span data-gap="true" /></p>',
        start: number,
        end: number,
      };
    }),
    // Writing questions (only 2 questions)
    // Academic Writing Task 1
    {
      id: "81",
      component: "writing" as const,
      part: "1",
      groupId: "writing_1",
      text: "<p>Academic Writing Task 1</p>",
      start: 1,
      end: 1,
    },
    // Academic Writing Task 2
    {
      id: "82",
      component: "writing" as const,
      part: "2",
      groupId: "writing_2",
      text: "<p>Academic Writing Task 2</p>",
      start: 2,
      end: 2,
    },
  ],
  groups: [
    // Listening groups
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
    // Reading groups (same start/end as listening but different component)
    // Reading completion group
    {
      id: "reading_1",
      component: "reading" as const,
      type: "completion" as const,
      title: "Reading Group 1",
      instructions: "Instructions for Reading Group 1",
      matchOptions: [],
      start: 1,
      end: 10,
    },
    ...Array.from({ length: 6 }, (_, index) => {
      return {
        id: `reading_${index + 2}`, // Reading group IDs
        component: "reading" as const,
        type: "yes_no" as const,
        title: `Reading Group ${index + 2}`,
        instructions: `Instructions for Reading Group ${index + 2}`,
        matchOptions: [],
        start: (index + 1) * 5 + 6, // Same start numbers as listening
        end: (index + 1) * 5 + 10, // Same end numbers as listening
      };
    }),
    // Writing groups (only 2 groups)
    // Academic Writing Task 1 group
    {
      id: "writing_1",
      component: "writing" as const,
      type: "academic_writing_1" as const,
      title: "Academic Writing Task 1",
      instructions:
        "Write at least 150 words describing the information shown in the chart, graph, or diagram.",
      matchOptions: [],
      start: 1,
      end: 1,
    },
    // Academic Writing Task 2 group
    {
      id: "writing_2",
      component: "writing" as const,
      type: "academic_writing_2" as const,
      title: "Academic Writing Task 2",
      instructions:
        "Write at least 250 words responding to the given prompt or question.",
      matchOptions: [],
      start: 2,
      end: 2,
    },
  ],
  passages: [],
};
