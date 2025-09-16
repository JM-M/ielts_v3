import { QUESTION_TYPES } from "@/modules/test/constants";
import {
  boolean,
  decimal,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { v4 as uuidv4 } from "uuid";
import {
  AllotedTimeSeconds,
  ComponentName,
  Instruction,
  Option,
  QuestionType,
  TestType,
} from "../../modules/test/types";
import { user } from "./auth";

// Test table
// TODO: Add ielts type (academic or general training)
export const test = pgTable("test", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  name: text("name").notNull(),
  type: text("type", {
    enum: ["listening", "reading", "writing", "speaking", "full_test"],
  })
    .notNull()
    .$type<TestType>(),
  allotedTimeSeconds: jsonb("alloted_time_seconds")
    .notNull()
    .$type<AllotedTimeSeconds>(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Recording table
export const recording = pgTable("recording", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  part: text("part").notNull(),
  audioUrl: text("audio_url").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Passage table
export const passage = pgTable("passage", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  part: text("part").notNull(),
  title: text("title"),
  contentJSONString: text("content").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Passage Segment Highlight table - stores which parts of passages should be highlighted
export const passageHighlight = pgTable("passage_highlight", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  questionId: uuid("question_id")
    .notNull()
    .references(() => question.id, { onDelete: "cascade" }),
  questionNumber: integer("question_number").notNull(),
  passageId: uuid("passage_id")
    .notNull()
    .references(() => passage.id, { onDelete: "cascade" }),
  startPos: integer("start_pos").notNull(),
  endPos: integer("end_pos").notNull(),
  highlightedText: text("highlighted_text"),
  nodePath: jsonb("node_path").$type<number[]>(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Question Group table
export const questionGroup = pgTable("question_group", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  component: text("component", {
    enum: ["listening", "reading", "writing", "speaking"],
  })
    .notNull()
    .$type<ComponentName>(),
  type: text("type", {
    enum: QUESTION_TYPES,
  })
    .notNull()
    .$type<QuestionType>(),
  part: text("part").notNull(),
  title: text("title"),
  image: text("image"),
  instruction: jsonb("instruction").$type<Instruction>(),
  matchOptions: jsonb("match_options").$type<Option[]>(),
  start: integer("start").notNull(),
  end: integer("end").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Question table
export const question = pgTable("question", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  groupId: uuid("group_id")
    .notNull()
    .references(() => questionGroup.id, { onDelete: "cascade" }),
  component: text("component", {
    enum: ["listening", "reading", "writing", "speaking"],
  })
    .notNull()
    .$type<ComponentName>(),
  contentJSONString: text("content_json_string").notNull(),
  options: jsonb("options").$type<Option[]>(),
  start: integer("start").notNull(),
  end: integer("end").notNull(),
  audioUrl: text("audio_url"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Answer table
export const answer = pgTable(
  "answer",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv4()),
    testId: uuid("test_id")
      .notNull()
      .references(() => test.id, { onDelete: "cascade" }),
    testSessionId: uuid("test_session_id")
      .notNull()
      .references(() => testSession.id, { onDelete: "cascade" }),
    questionId: uuid("question_id")
      .notNull()
      .references(() => question.id, { onDelete: "cascade" }),
    questionNumber: integer("question_number").notNull(),
    value: jsonb("value").notNull().$type<string | string[]>(),
    type: text("type", {
      enum: QUESTION_TYPES,
    })
      .notNull()
      .$type<QuestionType>(),
    audioUrl: text("audio_url"), // Add audio URL field for speaking responses
    isCorrect: boolean("is_correct"), // For listening and reading questions
    createdAt: timestamp("created_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
    updatedAt: timestamp("updated_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("unique_answer_per_session_question").on(
      table.testSessionId,
      table.questionId,
      table.questionNumber,
    ),
  ],
);

// Answer Key table
export const answerKey = pgTable("answer_key", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  questionId: uuid("question_id")
    .notNull()
    .references(() => question.id, { onDelete: "cascade" }),
  questionNumber: integer("question_number").notNull(),
  correctAnswers: jsonb("correct_answers").notNull().$type<string[]>(),
  type: text("type", {
    enum: QUESTION_TYPES,
  })
    .notNull()
    .$type<QuestionType>(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Test Session table - tracks which test a user is currently taking
export const testSession = pgTable(
  "test_session",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv4()),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    testId: uuid("test_id")
      .notNull()
      .references(() => test.id, { onDelete: "cascade" }),
    // status: text("status", {
    //   enum: ["in_progress", "completed", "paused", "abandoned"],
    // })
    //   .notNull()
    //   .$defaultFn(() => "in_progress"),
    // completedAt: timestamp("completed_at"),
    createdAt: timestamp("created_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
    updatedAt: timestamp("updated_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  // (table) => [
  //   // Ensure one active session per user per test
  //   unique().on(table.userId, table.testId, table.status),
  //   // Indexes for common queries
  //   index("user_status_idx").on(table.userId, table.status),
  //   index("test_status_idx").on(table.testId, table.status),
  // ],
);

// Test Result table - stores final scores and band scores
export const testResult = pgTable("test_result", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  testSessionId: uuid("test_session_id")
    .notNull()
    .references(() => testSession.id, { onDelete: "cascade" }),

  // Component scores (raw scores)
  listeningScore: integer("listening_score"),
  readingScore: integer("reading_score"),
  writingScore: integer("writing_score"),
  speakingScore: integer("speaking_score"),

  // Band scores (IELTS band scores 0-9, can include decimals like 7.5)
  listeningBand: decimal("listening_band", { precision: 3, scale: 1 }),
  readingBand: decimal("reading_band", { precision: 3, scale: 1 }),
  writingBand: decimal("writing_band", { precision: 3, scale: 1 }),
  speakingBand: decimal("speaking_band", { precision: 3, scale: 1 }),

  // Overall band score (can include decimals like 7.5)
  overallBand: decimal("overall_band", { precision: 3, scale: 1 }).notNull(),

  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const transcriptHighlight = pgTable("transcript_highlight", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => test.id, { onDelete: "cascade" }),
  questionId: uuid("question_id")
    .notNull()
    .references(() => question.id, { onDelete: "cascade" }),
  questionNumber: integer("question_number").notNull(),
  recordingId: uuid("recording_id")
    .notNull()
    .references(() => recording.id, { onDelete: "cascade" }),
  start_time: integer("start_time").notNull(),
  end_time: integer("end_time").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
});

// Writing Feedback table - stores detailed LLM feedback for writing tasks
export const writingFeedback = pgTable(
  "writing_feedback",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv4()),
    testSessionId: uuid("test_session_id")
      .notNull()
      .references(() => testSession.id, { onDelete: "cascade" }),
    questionId: uuid("question_id")
      .notNull()
      .references(() => question.id, { onDelete: "cascade" }),

    // Core scoring data
    overallScore: decimal("overall_score", {
      precision: 3,
      scale: 1,
    }).notNull(),
    wordCount: integer("word_count").notNull(),

    // Individual criterion scores
    taskAchievementScore: decimal("task_achievement_score", {
      precision: 3,
      scale: 1,
    }).notNull(),
    coherenceCohesionScore: decimal("coherence_cohesion_score", {
      precision: 3,
      scale: 1,
    }).notNull(),
    lexicalResourceScore: decimal("lexical_resource_score", {
      precision: 3,
      scale: 1,
    }).notNull(),
    grammaticalRangeScore: decimal("grammatical_range_score", {
      precision: 3,
      scale: 1,
    }).notNull(),

    // Detailed feedback (stored as JSONB for flexibility)
    feedbackData: jsonb("feedback_data").notNull(),

    // Chart data for quick UI access
    chartData: jsonb("chart_data").notNull(),

    // Metadata
    llmModel: text("llm_model").notNull().default("gpt-4o"),
    llmVersion: text("llm_version"), // Track prompt versions
    processingTimeMs: integer("processing_time_ms"),

    createdAt: timestamp("created_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
    updatedAt: timestamp("updated_at")
      .$defaultFn(() => /* @__PURE__ */ new Date())
      .notNull(),
  },
  (table) => [
    // Ensure one feedback per question per session
    uniqueIndex("unique_feedback_per_session_question").on(
      table.testSessionId,
      table.questionId,
    ),
    // Index for quick lookups
    index("feedback_session_idx").on(table.testSessionId),
    index("feedback_question_idx").on(table.questionId),
  ],
);
