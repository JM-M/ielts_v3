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
    // Questions 11-15: single_mcq type
    ...Array.from({ length: 5 }, (_, index) => {
      const number = index + 11;
      return {
        id: (index + 11).toString(),
        component: "listening" as const,
        part: "2",
        groupId: "2",
        text: '<p>Question 1 <span data-gap="true" /></p>',
        options: [
          { id: `${number}_a`, text: "Option A", value: "a" },
          { id: `${number}_b`, text: "Option B", value: "b" },
          { id: `${number}_c`, text: "Option C", value: "c" },
          { id: `${number}_d`, text: "Option D", value: "d" },
        ],
        start: number,
        end: number,
      };
    }),
    // Questions 16-19: true_false type
    ...Array.from({ length: 4 }, (_, index) => {
      const part = "3";
      const groupId = "3";
      const number = index + 16;
      return {
        id: (index + 16).toString(),
        component: "listening" as const,
        part,
        groupId,
        text: '<p>Question 1 <span data-gap="true" /></p>',
        start: number,
        end: number,
      };
    }),
    // Questions 20-30: multiple_mcq type
    ...Array.from({ length: 11 }, (_, index) => {
      const number = index + 20;
      return {
        id: (index + 20).toString(),
        component: "listening" as const,
        part: "4",
        groupId: "4",
        text: '<p>Question 1 <span data-gap="true" /></p>',
        options: [
          { id: `${number}_a`, text: "Option A", value: "a" },
          { id: `${number}_b`, text: "Option B", value: "b" },
          { id: `${number}_c`, text: "Option C", value: "c" },
          { id: `${number}_d`, text: "Option D", value: "d" },
        ],
        start: number,
        end: number,
      };
    }),
    // Questions 31-40: true_false type
    ...Array.from({ length: 10 }, (_, index) => {
      const part = "5";
      const groupId = "5";
      const number = index + 31;
      return {
        id: (index + 31).toString(),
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
    // Questions 11-15: single_mcq type
    ...Array.from({ length: 5 }, (_, index) => {
      const number = index + 11;
      return {
        id: (index + 51).toString(),
        component: "reading" as const,
        part: "2",
        groupId: "reading_2",
        text: '<p>Reading Question 1 <span data-gap="true" /></p>',
        options: [
          { id: `reading_${number}_a`, text: "Option A", value: "a" },
          { id: `reading_${number}_b`, text: "Option B", value: "b" },
          { id: `reading_${number}_c`, text: "Option C", value: "c" },
          { id: `reading_${number}_d`, text: "Option D", value: "d" },
        ],
        start: number,
        end: number,
      };
    }),
    // Questions 16-19: true_false type
    ...Array.from({ length: 4 }, (_, index) => {
      const part = "3";
      const groupId = "3";
      const number = index + 16;
      return {
        id: (index + 56).toString(),
        component: "reading" as const,
        part,
        groupId: `reading_${groupId}`,
        text: '<p>Reading Question 1 <span data-gap="true" /></p>',
        start: number,
        end: number,
      };
    }),
    // Questions 20-30: multiple_mcq type
    ...Array.from({ length: 11 }, (_, index) => {
      const number = index + 20;
      return {
        id: (index + 60).toString(),
        component: "reading" as const,
        part: "4",
        groupId: "reading_4",
        text: '<p>Reading Question 1 <span data-gap="true" /></p>',
        options: [
          { id: `reading_${number}_a`, text: "Option A", value: "a" },
          { id: `reading_${number}_b`, text: "Option B", value: "b" },
          { id: `reading_${number}_c`, text: "Option C", value: "c" },
          { id: `reading_${number}_d`, text: "Option D", value: "d" },
        ],
        start: number,
        end: number,
      };
    }),
    // Questions 31-40: true_false type
    ...Array.from({ length: 10 }, (_, index) => {
      const part = "5";
      const groupId = "5";
      const number = index + 31;
      return {
        id: (index + 71).toString(),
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
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 1,
      end: 10,
    },
    // Group 2: single_mcq type (questions 11-15)
    {
      id: "2",
      component: "listening" as const,
      type: "single_mcq" as const,
      title: "Group 2",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 11,
      end: 15,
    },
    // Group 3: true_false type (questions 16-19)
    {
      id: "3",
      component: "listening" as const,
      type: "true_false" as const,
      title: "Group 3",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 16,
      end: 19,
    },
    // Group 4: multiple_mcq type (questions 20-30)
    {
      id: "4",
      component: "listening" as const,
      type: "multiple_mcq" as const,
      title: "Group 4",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 20,
      end: 30,
    },
    // Group 5: true_false type (questions 31-40)
    {
      id: "5",
      component: "listening" as const,
      type: "true_false" as const,
      title: "Group 5",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 31,
      end: 40,
    },
    // Reading groups (same start/end as listening but different component)
    // Reading completion group
    {
      id: "reading_1",
      component: "reading" as const,
      type: "completion" as const,
      title: "Reading Group 1",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 1,
      end: 10,
    },
    // Reading Group 2: single_mcq type (questions 11-15)
    {
      id: "reading_2",
      component: "reading" as const,
      type: "single_mcq" as const,
      title: "Reading Group 2",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 11,
      end: 15,
    },
    // Reading Group 3: true_false type (questions 16-19)
    {
      id: "reading_3",
      component: "reading" as const,
      type: "true_false" as const,
      title: "Reading Group 3",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 16,
      end: 19,
    },
    // Reading Group 4: multiple_mcq type (questions 20-30)
    {
      id: "reading_4",
      component: "reading" as const,
      type: "multiple_mcq" as const,
      title: "Reading Group 4",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 20,
      end: 30,
    },
    // Reading Group 5: true_false type (questions 31-40)
    {
      id: "reading_5",
      component: "reading" as const,
      type: "true_false" as const,
      title: "Reading Group 5",
      instruction: {
        completionType: "notes" as const,
        completionValueType: "one_word" as const,
      },
      matchOptions: [],
      start: 31,
      end: 40,
    },
    // Writing groups (only 2 groups)
    // Academic Writing Task 1 group
    {
      id: "writing_1",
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
    // Academic Writing Task 2 group
    {
      id: "writing_2",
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
  ],
  passages: [],
};
