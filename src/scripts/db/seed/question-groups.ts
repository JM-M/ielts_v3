import { db } from "@/db";
import { questionGroup } from "@/db/schema/test";
import { v4 as uuidv4 } from "uuid";

export async function seedQuestionGroups(testId: string) {
  // Create question groups
  const questionGroups = [
    // // Reading Group 1: Completion type (questions 1-10)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "reading" as const,
    //   type: "completion" as const,
    //   part: "1",
    //   title: "Reading Completion Task 1",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 1,
    //   end: 10,
    // },
    // // Reading Group 2: Single MCQ type (questions 11-19)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "reading" as const,
    //   type: "single_mcq" as const,
    //   part: "2",
    //   title: "Reading Multiple Choice Task 1",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 11,
    //   end: 19,
    // },
    // // Reading Group 3: Single MCQ type (questions 20-26)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "reading" as const,
    //   type: "single_mcq" as const,
    //   part: "3",
    //   title: "Reading Multiple Choice Task 2",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 20,
    //   end: 26,
    // },
    // // Reading Group 3b: Multiple MCQ type (questions 27-30)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "reading" as const,
    //   type: "multiple_mcq" as const,
    //   part: "3",
    //   title: "Reading Multiple Choice Task 3",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 27,
    //   end: 30,
    // },
    // // Reading Group 4: True/False type (questions 31-40)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "reading" as const,
    //   type: "true_false" as const,
    //   part: "4",
    //   title: "Reading True/False Task 1",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 31,
    //   end: 40,
    // },
    // // Listening Group 1: Completion type (questions 1-10)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "listening" as const,
    //   type: "completion" as const,
    //   part: "1",
    //   title: "Listening Completion Task 1",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 1,
    //   end: 10,
    // },
    // // Listening Group 2: Single MCQ type (questions 11-19)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "listening" as const,
    //   type: "single_mcq" as const,
    //   part: "2",
    //   title: "Listening Multiple Choice Task 1",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 11,
    //   end: 19,
    // },
    // // Listening Group 3: Single MCQ type (questions 20-26)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "listening" as const,
    //   type: "single_mcq" as const,
    //   part: "3",
    //   title: "Listening Multiple Choice Task 2",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 20,
    //   end: 26,
    // },
    // // Listening Group 3b: Multiple MCQ type (questions 27-30)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "listening" as const,
    //   type: "multiple_mcq" as const,
    //   part: "3",
    //   title: "Listening Multiple Choice Task 3",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 27,
    //   end: 30,
    // },
    // // Listening Group 4: True/False type (questions 31-40)
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "listening" as const,
    //   type: "true_false" as const,
    //   part: "4",
    //   title: "Listening True/False Task 1",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 31,
    //   end: 40,
    // },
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
      image: "path/to/chart-image.jpg", // Placeholder for future image support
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
    // // Speaking Group 1: Speaking Part 1
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "speaking" as const,
    //   type: "speaking_part_1" as const,
    //   part: "1",
    //   title: "Speaking Part 1",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 1,
    //   end: 1,
    // },
    // // Speaking Group 2: Speaking Part 2
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "speaking" as const,
    //   type: "speaking_part_2" as const,
    //   part: "2",
    //   title: "Speaking Part 2",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 2,
    //   end: 2,
    // },
    // // Speaking Group 3: Speaking Part 3
    // {
    //   id: uuidv4(),
    //   testId,
    //   component: "speaking" as const,
    //   type: "speaking_part_3" as const,
    //   part: "3",
    //   title: "Speaking Part 3",
    //   instruction: {
    //     completionType: "notes" as const,
    //     completionValueType: "one_word" as const,
    //   },
    //   matchOptions: [],
    //   start: 3,
    //   end: 4,
    // },
  ];

  console.log("📋 Creating question groups...");
  const insertedGroups = await db
    .insert(questionGroup)
    .values(questionGroups)
    .returning();

  console.log(`✅ Created ${insertedGroups.length} question groups`);
  return insertedGroups;
}
