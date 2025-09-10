export const QUESTION_TYPES = [
  "yes_no",
  "true_false",
  "single_mcq",
  "multiple_mcq",
  "completion",
  "matching",
  "completion",
  "flow_chart",
  "diagram",
  "short_answer",
  "academic_writing_1",
  "academic_writing_2",
  "speaking_part_1",
  "speaking_part_2",
  "speaking_part_3",
] as const;

export const TEST_TYPES = [
  "full_test",
  "listening",
  "reading",
  "writing",
  "speaking",
] as const;

// export const INIT_TEST: Test = {
//   id: "1",
//   name: "Test 1",
//   type: "full_test",
//   allotedTimeSeconds: {
//     listening: 30 * 60,
//     reading: 60 * 60,
//     writing: 60 * 60,
//   },
//   questions: [
//     // Listening questions (1-40)
//     // Completion question moved to start (1-10) - Rich text example
//     {
//       id: "1",
//       component: "listening" as const,
//       groupId: "1",
//       contentJSONString: JSON.stringify({
//         type: "doc",
//         content: [
//           {
//             type: "paragraph",
//             content: [
//               {
//                 type: "text",
//                 text: "The IELTS listening test is designed to assess your ability to understand ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " in various contexts. During the test, you will hear ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " different recordings, each lasting approximately ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " minutes. The recordings feature speakers with ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " accents, including British, American, Australian, and ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: ". You will be given time to read the questions before each ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " begins. The test includes various question types such as ",
//               },
//               { type: "blank" },
//               { type: "text", text: ", multiple choice, and " },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " questions. It is important to listen carefully and write your answers in ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " as you hear them. Remember that spelling and ",
//               },
//               { type: "blank" },
//               {
//                 type: "text",
//                 text: " are crucial for achieving a high score.",
//               },
//             ],
//           },
//         ],
//       }),
//       start: 1,
//       end: 10,
//     },
//     // Questions 11-19: Merged part 2 and 3 - single_mcq and true_false types
//     // Questions 11-15: single_mcq type
//     ...Array.from({ length: 5 }, (_, index) => {
//       const number = index + 11;
//       return {
//         id: (index + 11).toString(),
//         component: "listening" as const,
//         groupId: "2",
//         contentJSONString: createSimpleTextContent(
//           `What is the main topic of the conversation?`,
//         ),
//         options: [
//           { id: `${number}_a`, text: "Option A", value: "a" },
//           { id: `${number}_b`, text: "Option B", value: "b" },
//           { id: `${number}_c`, text: "Option C", value: "c" },
//           { id: `${number}_d`, text: "Option D", value: "d" },
//         ],
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 16-19: true_false type
//     ...Array.from({ length: 4 }, (_, index) => {
//       const groupId = "2";
//       const number = index + 16;
//       return {
//         id: (index + 16).toString(),
//         component: "listening" as const,
//         groupId,
//         contentJSONString: createSimpleTextContent(
//           `The speaker mentions that the new policy will be implemented next month.`,
//         ),
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 20-26: multiple_mcq type - Simple text example
//     ...Array.from({ length: 7 }, (_, index) => {
//       const number = index + 20;
//       return {
//         id: (index + 20).toString(),
//         component: "listening" as const,
//         groupId: "3",
//         contentJSONString: createSimpleTextContent(
//           `Which of the following are mentioned as benefits of the new system?`,
//         ),
//         options: [
//           { id: `${number}_a`, text: "Option A", value: "a" },
//           { id: `${number}_b`, text: "Option B", value: "b" },
//           { id: `${number}_c`, text: "Option C", value: "c" },
//           { id: `${number}_d`, text: "Option D", value: "d" },
//         ],
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 27-30: multiple_mcq type - Simple text example
//     ...Array.from({ length: 4 }, (_, index) => {
//       const number = index + 27;
//       return {
//         id: (index + 27).toString(),
//         component: "listening" as const,
//         groupId: "3b",
//         contentJSONString: createSimpleTextContent(
//           `Which of the following are mentioned as benefits of the new system?`,
//         ),
//         options: [
//           { id: `${number}_a`, text: "Option A", value: "a" },
//           { id: `${number}_b`, text: "Option B", value: "b" },
//           { id: `${number}_c`, text: "Option C", value: "c" },
//           { id: `${number}_d`, text: "Option D", value: "d" },
//         ],
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 31-40: yes_no type - Simple text example
//     ...Array.from({ length: 10 }, (_, index) => {
//       const groupId = "4";
//       const number = index + 31;
//       return {
//         id: (index + 31).toString(),
//         component: "listening" as const,
//         groupId,
//         contentJSONString: createSimpleTextContent(
//           `Does the speaker agree with the proposed changes?`,
//         ),
//         start: number,
//         end: number,
//       };
//     }),
//     // Reading questions (same start/end as listening but different component)
//     // Reading completion question (1-10) - Rich text example
//     {
//       id: "41",
//       component: "reading" as const,
//       groupId: "reading_1",
//       contentJSONString: JSON.stringify({
//         type: "doc",
//         content: [
//           {
//             type: "paragraph",
//             content: [
//               { type: "text", text: "The history of " },
//               { type: "blank" },
//               { type: "text", text: " dates back to ancient times when " },
//               { type: "blank" },
//               { type: "text", text: " first discovered its properties." },
//             ],
//           },
//         ],
//       }),
//       start: 1,
//       end: 10,
//     },
//     // Questions 11-19: Merged part 2 and 3 - single_mcq and true_false types
//     // Questions 11-15: single_mcq type
//     ...Array.from({ length: 5 }, (_, index) => {
//       const number = index + 11;
//       return {
//         id: (index + 51).toString(),
//         component: "reading" as const,
//         groupId: "reading_2",
//         contentJSONString: createSimpleTextContent(
//           `What is the main purpose of the passage?`,
//         ),
//         options: [
//           { id: `reading_${number}_a`, text: "Option A", value: "a" },
//           { id: `reading_${number}_b`, text: "Option B", value: "b" },
//           { id: `reading_${number}_c`, text: "Option C", value: "c" },
//           { id: `reading_${number}_d`, text: "Option D", value: "d" },
//         ],
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 16-19: true_false type
//     ...Array.from({ length: 4 }, (_, index) => {
//       const groupId = "2";
//       const number = index + 16;
//       return {
//         id: (index + 56).toString(),
//         component: "reading" as const,
//         groupId: `reading_${groupId}`,
//         contentJSONString: createSimpleTextContent(
//           `The author suggests that modern technology has improved communication.`,
//         ),
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 20-26: multiple_mcq type - Simple text example
//     ...Array.from({ length: 7 }, (_, index) => {
//       const number = index + 20;
//       return {
//         id: (index + 60).toString(),
//         component: "reading" as const,
//         groupId: "reading_3",
//         contentJSONString: createSimpleTextContent(
//           `Which of the following statements are supported by the text?`,
//         ),
//         options: [
//           { id: `reading_${number}_a`, text: "Option A", value: "a" },
//           { id: `reading_${number}_b`, text: "Option B", value: "b" },
//           { id: `reading_${number}_c`, text: "Option C", value: "c" },
//           { id: `reading_${number}_d`, text: "Option D", value: "d" },
//         ],
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 27-30: multiple_mcq type - Simple text example
//     ...Array.from({ length: 4 }, (_, index) => {
//       const number = index + 27;
//       return {
//         id: (index + 67).toString(),
//         component: "reading" as const,
//         groupId: "reading_3b",
//         contentJSONString: createSimpleTextContent(
//           `Which of the following statements are supported by the text?`,
//         ),
//         options: [
//           { id: `reading_${number}_a`, text: "Option A", value: "a" },
//           { id: `reading_${number}_b`, text: "Option B", value: "b" },
//           { id: `reading_${number}_c`, text: "Option C", value: "c" },
//           { id: `reading_${number}_d`, text: "Option D", value: "d" },
//         ],
//         start: number,
//         end: number,
//       };
//     }),
//     // Questions 31-40: yes_no type - Simple text example
//     ...Array.from({ length: 10 }, (_, index) => {
//       const groupId = "4";
//       const number = index + 31;
//       return {
//         id: (index + 71).toString(),
//         component: "reading" as const,
//         groupId: `reading_${groupId}`,
//         contentJSONString: createSimpleTextContent(
//           `Does the text mention any environmental concerns?`,
//         ),
//         start: number,
//         end: number,
//       };
//     }),
//     // Writing questions (only 2 questions)
//     // Academic Writing Task 1 - Simple text example
//     {
//       id: "81",
//       component: "writing" as const,
//       groupId: "writing_1",
//       contentJSONString: createSimpleTextContent(
//         "Academic Writing Task 1: Describe the information shown in the chart below.",
//       ),
//       start: 1,
//       end: 1,
//     },
//     // Academic Writing Task 2 - Simple text example
//     {
//       id: "82",
//       component: "writing" as const,
//       groupId: "writing_2",
//       contentJSONString: createSimpleTextContent(
//         "Academic Writing Task 2: Discuss the advantages and disadvantages of remote work.",
//       ),
//       start: 2,
//       end: 2,
//     },
//     // Speaking questions (1-14)
//     // Part 1: 10 questions (1-10)
//     ...Array.from({ length: 3 }, (_, index) => {
//       const number = index + 1;
//       return {
//         id: (index + 83).toString(),
//         component: "speaking" as const,
//         groupId: "speaking_1",
//         contentJSONString: createSimpleTextContent(
//           `Tell me about your hometown.`,
//         ),
//         start: number,
//         end: number,
//         audioUrl: `https://milvus-1.s3.us-east-1.amazonaws.com/speaking-${number}.mp3`,
//       };
//     }),
//     // Part 2: 1 question (11)
//     {
//       id: "93",
//       component: "speaking" as const,
//       groupId: "speaking_2",
//       contentJSONString: createSimpleTextContent(
//         "Describe a place you would like to visit. You should say: where it is, when you would like to go there, what you would do there, and explain why you would like to visit this place.",
//       ),
//       start: 11,
//       end: 11,
//       audioUrl: "https://milvus-1.s3.us-east-1.amazonaws.com/speaking-4.mp3",
//     },
//     // Part 3: 3 questions (12-14)
//     ...Array.from({ length: 3 }, (_, index) => {
//       const number = index + 12;
//       const questions = [
//         "What are the benefits of traveling to different countries?",
//         "How has tourism changed in recent years?",
//         "Do you think people should travel more or less?",
//       ];
//       return {
//         id: (index + 94).toString(),
//         component: "speaking" as const,
//         groupId: "speaking_3",
//         contentJSONString: createSimpleTextContent(questions[index]),
//         start: number,
//         end: number,
//         audioUrl: "https://milvus-1.s3.us-east-1.amazonaws.com/speaking-4.mp3",
//       };
//     }),
//   ].filter((question) => ["reading", "speaking"].includes(question.component)),
//   groups: [
//     // Listening groups
//     // Completion group moved to start
//     {
//       id: "1",
//       component: "listening" as const,
//       type: "completion" as const,
//       part: "1",
//       title: "Group 1",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 1,
//       end: 10,
//     },
//     // Group 2: Merged single_mcq and true_false types (questions 11-19)
//     {
//       id: "2",
//       component: "listening" as const,
//       type: "single_mcq" as const,
//       part: "2",
//       title: "Group 2",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 11,
//       end: 19,
//     },
//     // Group 3: single_mcq type (questions 20-26) - now part 3
//     {
//       id: "3",
//       component: "listening" as const,
//       type: "single_mcq" as const,
//       part: "3",
//       title: "Group 3",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 20,
//       end: 26,
//     },
//     // Group 3b: multiple_mcq type (questions 27-30) - part 3 second group
//     {
//       id: "3b",
//       component: "listening" as const,
//       type: "multiple_mcq" as const,
//       part: "3",
//       title: "Group 3b",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 27,
//       end: 30,
//     },
//     // Group 4: true_false type (questions 31-40) - now part 4
//     {
//       id: "4",
//       component: "listening" as const,
//       type: "true_false" as const,
//       part: "4",
//       title: "Group 4",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 31,
//       end: 40,
//     },
//     // Reading groups (same start/end as listening but different component)
//     // Reading completion group
//     {
//       id: "reading_1",
//       component: "reading" as const,
//       type: "completion" as const,
//       part: "1",
//       title: "Reading Group 1",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 1,
//       end: 10,
//     },
//     // Reading Group 2: Merged single_mcq and true_false types (questions 11-19)
//     {
//       id: "reading_2",
//       component: "reading" as const,
//       type: "single_mcq" as const,
//       part: "2",
//       title: "Reading Group 2",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 11,
//       end: 19,
//     },
//     // Reading Group 3: single_mcq type (questions 20-26) - now part 3
//     {
//       id: "reading_3",
//       component: "reading" as const,
//       type: "single_mcq" as const,
//       part: "3",
//       title: "Reading Group 3",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 20,
//       end: 26,
//     },
//     // Reading Group 3b: multiple_mcq type (questions 27-30) - part 3 second group
//     {
//       id: "reading_3b",
//       component: "reading" as const,
//       type: "multiple_mcq" as const,
//       part: "3",
//       title: "Reading Group 3b",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 27,
//       end: 30,
//     },
//     // Reading Group 4: true_false type (questions 31-40) - now part 4
//     {
//       id: "reading_4",
//       component: "reading" as const,
//       type: "true_false" as const,
//       part: "4",
//       title: "Reading Group 4",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 31,
//       end: 40,
//     },
//     // Writing groups (only 2 groups)
//     // Academic Writing Task 1 group
//     {
//       id: "writing_1",
//       component: "writing" as const,
//       type: "academic_writing_1" as const,
//       part: "1",
//       title: "Academic Writing Task 1",
//       instruction: {
//         completionType: "sentences" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 1,
//       end: 1,
//     },
//     // Academic Writing Task 2 group
//     {
//       id: "writing_2",
//       component: "writing" as const,
//       type: "academic_writing_2" as const,
//       part: "2",
//       title: "Academic Writing Task 2",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 2,
//       end: 2,
//     },
//     // Speaking groups (only 3 groups)
//     // Speaking Group 1: Part 1 (1-10)
//     {
//       id: "speaking_1",
//       component: "speaking" as const,
//       type: "speaking_part_1" as const,
//       part: "1",
//       title: "Speaking Group 1",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 1,
//       end: 10,
//     },
//     // Speaking Group 2: Part 2 (11)
//     {
//       id: "speaking_2",
//       component: "speaking" as const,
//       type: "speaking_part_2" as const,
//       part: "2",
//       title: "Speaking Group 2",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 11,
//       end: 11,
//     },
//     // Speaking Group 3: Part 3 (12-14)
//     {
//       id: "speaking_3",
//       component: "speaking" as const,
//       type: "speaking_part_3" as const,
//       part: "3",
//       title: "Speaking Group 3",
//       instruction: {
//         completionType: "notes" as const,
//         completionValueType: "one_word" as const,
//       },
//       matchOptions: [],
//       start: 12,
//       end: 14,
//     },
//   ].filter((group) => ["reading", "speaking"].includes(group.component)),
//   passages: [],
// };
