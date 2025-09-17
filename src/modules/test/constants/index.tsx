export const QUESTION_TYPES = [
  "yes_no",
  "true_false",
  "single_mcq",
  "multiple_mcq",
  "matching",
  "completion",
  "flow_chart",
  "diagram",
  "short_answer",
  "academic_writing_1",
  "academic_writing_2", // TODO: Change this to just "writing_2"
  "general_training_writing_1",
  "speaking_part_1",
  "speaking_part_2",
  "speaking_part_3",
] as const;

export const WRITING_TYPES = [
  "academic_writing_1",
  "academic_writing_2",
  "general_training_writing_1",
] as const;

export const SPEAKING_PARTS = ["1", "2", "3"] as const;

export const LISTENING_PARTS = ["1", "2", "3", "4"] as const;

export const READING_PARTS = ["1", "2", "3"] as const; // TODO: Confirm this

export const TEST_TYPES = [
  "full_test",
  "listening",
  "reading",
  "writing",
  "speaking",
] as const;

export const COMPONENT_NAMES = [
  "listening",
  "reading",
  "writing",
  "speaking",
] as const;

export const IELTS_TYPES = ["academic", "general-training"] as const;
