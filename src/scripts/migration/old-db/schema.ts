import {
  boolean,
  decimal,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { v4 as uuidv4 } from "uuid";

// User table
export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name"),
  email: text("email"),
  emailVerified: timestamp("emailVerified"),
  image: text("image"),
});

// Account table (NextAuth)
export const account = pgTable("account", {
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  provider: text("provider").notNull(),
  providerAccountId: text("providerAccountId").notNull(),
  refresh_token: text("refresh_token"),
  access_token: text("access_token"),
  expires_at: integer("expires_at"),
  token_type: text("token_type"),
  scope: text("scope"),
  id_token: text("id_token"),
  session_state: text("session_state"),
});

// Session table (NextAuth)
export const session = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  expires: timestamp("expires").notNull(),
});

// Authenticator table (WebAuthn)
export const authenticator = pgTable("authenticator", {
  credentialID: text("credentialID").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  providerAccountId: text("providerAccountId").notNull(),
  credentialPublicKey: text("credentialPublicKey").notNull(),
  counter: integer("counter").notNull(),
  credentialDeviceType: text("credentialDeviceType").notNull(),
  credentialBackedUp: boolean("credentialBackedUp").notNull(),
  transports: text("transports"),
});

// Verification Token table (NextAuth)
export const verificationToken = pgTable("verificationToken", {
  identifier: text("identifier").notNull(),
  token: text("token").notNull(),
  expires: timestamp("expires").notNull(),
});

// User Profile table
export const userProfile = pgTable("user_profile", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  testDate: timestamp("test_date"),
  testType: text("test_type"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Tests table
export const tests = pgTable("tests", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  name: text("name").notNull(),
  components: jsonb("components").notNull(),
  type: text("type").notNull(),
  source: text("source").notNull(),
  hidden: boolean("hidden").notNull().default(false),
  bookNum: integer("book_num"),
  testNum: integer("test_num"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Audio Scripts table
export const audioScripts = pgTable("audio_scripts", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  audio: text("audio").notNull(),
  script: text("script").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Passages table
export const passages = pgTable("passages", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  content: text("content").notNull(),
  title: text("title").notNull(),
  labelled: boolean("labelled").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Question Groups table
export const questionGroups = pgTable("question_groups", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  type: text("type").notNull(),
  instruction: text("instruction").notNull(),
  title: text("title"),
  questions: jsonb("questions"),
  matchOptions: jsonb("match_options"),
  labelOptions: jsonb("label_options"),
  image: text("image"),
  passageId: uuid("passage_id").references(() => passages.id),
  audioScriptId: uuid("audio_script_id").references(() => audioScripts.id),
  bookPageNumber: text("book_page_number"),
  book: text("book"),
  testId: uuid("test_id")
    .notNull()
    .references(() => tests.id, { onDelete: "cascade" }),
  component: text("component").notNull(),
  sectionIndex: integer("section_index").notNull(),
  pageIndex: integer("page_index").notNull(),
  index: integer("index").notNull(),
  matchOptionsTitle: text("match_options_title"),
  imageTitle: text("image_title"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Questions table
export const questions = pgTable("questions", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  questionGroupId: uuid("question_group_id")
    .notNull()
    .references(() => questionGroups.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  options: jsonb("options"),
  numCorrectOptions: integer("num_correct_options"),
  range: jsonb("range").notNull(),
  label: text("label"),
  title: text("title"),
  testId: uuid("test_id").references(() => tests.id),
  component: text("component").notNull(),
  sectionIndex: integer("section_index").notNull(),
  pageIndex: integer("page_index").notNull(),
  questionGroupIndex: integer("question_group_index").notNull(),
  index: integer("index").notNull(),
  type: text("type").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Answers table
export const answers = pgTable("answers", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  questionId: uuid("question_id")
    .notNull()
    .references(() => questions.id, { onDelete: "cascade" }),
  testId: uuid("test_id")
    .notNull()
    .references(() => tests.id, { onDelete: "cascade" }),
  answerKeys: jsonb("answer_keys").notNull(),
  label: text("label").notNull(),
  questionGroupId: uuid("question_group_id")
    .notNull()
    .references(() => questionGroups.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  component: text("component").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Test Attempts table
export const testAttempts = pgTable("test_attempts", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  testId: uuid("test_id")
    .notNull()
    .references(() => tests.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  readingScore: integer("reading_score"),
  readingTotal: integer("reading_total"),
  listeningScore: integer("listening_score"),
  listeningTotal: integer("listening_total"),
  speakingScore: integer("speaking_score"),
  speakingTotal: integer("speaking_total"),
  writingScore: integer("writing_score"),
  writingTotal: integer("writing_total"),
  totalScore: integer("total_score"),
  config: jsonb("config").default(
    '{"isTimed": true, "components": {"reading": true, "writing": true, "speaking": true, "listening": true}}',
  ),
  status: text("status").notNull().default("ongoing"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Question Attempts table
export const questionAttempts = pgTable("question_attempts", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  questionId: uuid("question_id")
    .notNull()
    .references(() => questions.id, { onDelete: "cascade" }),
  testId: uuid("test_id")
    .notNull()
    .references(() => tests.id, { onDelete: "cascade" }),
  answerKeys: jsonb("answer_keys").notNull(),
  label: text("label").notNull(),
  questionGroupId: uuid("question_group_id")
    .notNull()
    .references(() => questionGroups.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  component: text("component").notNull(),
  userId: text("user_id").references(() => user.id),
  attemptId: uuid("attempt_id").references(() => testAttempts.id),
  isCorrect: boolean("is_correct"),
  score: integer("score"),
  maxScore: integer("max_score"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Question Group Attempts table
export const questionGroupAttempts = pgTable("question_group_attempts", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  attemptId: uuid("attempt_id").references(() => testAttempts.id),
  testId: uuid("test_id")
    .notNull()
    .references(() => tests.id, { onDelete: "cascade" }),
  questionGroupId: uuid("question_group_id")
    .notNull()
    .references(() => questionGroups.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  component: text("component").notNull(),
  isCompleted: boolean("is_completed").notNull(),
  score: integer("score"),
  maxScore: integer("max_score"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Study Plan Templates table
export const studyPlanTemplates = pgTable("study_plan_templates", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  name: text("name").notNull(),
  description: text("description").notNull(),
});

// Template Practice Sessions table
export const templatePracticeSessions = pgTable("template_practice_sessions", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  template: uuid("template")
    .notNull()
    .references(() => studyPlanTemplates.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  testName: text("test_name"),
  component: text("component"),
  questionType: text("question_type"),
  durationSecs: integer("duration_secs").notNull(),
  testId: uuid("test_id").references(() => tests.id),
  day: integer("day").notNull(),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Study Plan Practice Sessions table
export const studyPlanPracticeSessions = pgTable(
  "study_plan_practice_sessions",
  {
    id: uuid("id")
      .primaryKey()
      .$defaultFn(() => uuidv4()),
    template: uuid("template")
      .notNull()
      .references(() => studyPlanTemplates.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    testName: text("test_name"),
    component: text("component"),
    questionType: text("question_type"),
    durationSecs: integer("duration_secs").notNull(),
    testId: uuid("test_id").references(() => tests.id),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    date: timestamp("date").notNull(),
    isCompleted: boolean("is_completed").notNull(),
    createdAt: timestamp("created_at")
      .$defaultFn(() => new Date())
      .notNull(),
    updatedAt: timestamp("updated_at")
      .$defaultFn(() => new Date())
      .notNull(),
  },
);

// Writing Task Answers table
export const writingTaskAnswers = pgTable("writing_task_answers", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  questionId: uuid("question_id").references(() => questions.id),
  questionGroupId: uuid("question_group_id").references(
    () => questionGroups.id,
  ),
  testId: uuid("test_id").references(() => tests.id),
  response: text("response").notNull(),
  comment: text("comment"),
  bandScore: decimal("band_score").notNull(),
  type: text("type").notNull(),
  source: text("source").notNull(),
  questionPrompt: text("question_prompt"),
  questionImage: text("question_image"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => new Date())
    .notNull(),
});

// Writing Task Scores Table
export const writingTaskScoresTable = pgTable("writing_task_scores_table", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv4()),
  eval: jsonb("eval").notNull(),
  trBand: decimal("tr_band"),
  taBand: decimal("ta_band"),
  ccBand: decimal("cc_band"),
  lrBand: decimal("lr_band"),
  graBand: decimal("gra_band"),
  overallBand: decimal("overall_band"),
  status: text("status").notNull(),
  attemptId: uuid("attempt_id")
    .notNull()
    .references(() => testAttempts.id, { onDelete: "cascade" }),
  testId: uuid("test_id")
    .notNull()
    .references(() => tests.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  questionId: uuid("question_id")
    .notNull()
    .references(() => questions.id, { onDelete: "cascade" }),
});

// Add indexes and unique constraints
export const oldSchemaIndexes = {
  // Primary key indexes are automatically created by Drizzle
  // Unique indexes
  questionLabelUnique: uniqueIndex("question_label_unique").on(
    answers.questionId,
    answers.label,
  ),
  userAttemptAnswerUnique: uniqueIndex("user_attempt_answer_unique").on(
    questionAttempts.questionId,
    questionAttempts.label,
    questionAttempts.attemptId,
    questionAttempts.userId,
  ),
  userAttemptQuestionGroupUnique: uniqueIndex(
    "user_attempt_question_group_unique",
  ).on(
    questionGroupAttempts.userId,
    questionGroupAttempts.questionGroupId,
    questionGroupAttempts.attemptId,
  ),
  questionGroupPathUnique: uniqueIndex("question_group_path_unique").on(
    questionGroups.testId,
    questionGroups.component,
    questionGroups.sectionIndex,
    questionGroups.pageIndex,
    questionGroups.index,
  ),
  questionPathUnique: uniqueIndex("question_path_unique").on(
    questions.testId,
    questions.component,
    questions.sectionIndex,
    questions.pageIndex,
    questions.questionGroupIndex,
    questions.index,
  ),
  studyPlanTemplatesNameUnique: uniqueIndex(
    "study_plan_templates_name_unique",
  ).on(studyPlanTemplates.name),
  testsNameUnique: uniqueIndex("tests_name_unique").on(tests.name),
  userEmailUnique: uniqueIndex("user_email_unique").on(user.email),
  userProfileUserIdUnique: uniqueIndex("user_profile_user_id_unique").on(
    userProfile.userId,
  ),
  testTypeUnique: uniqueIndex("test_type_unique").on(
    writingTaskAnswers.testId,
    writingTaskAnswers.type,
  ),
  attemptQuestionUnique: uniqueIndex("attempt_question_unique").on(
    writingTaskScoresTable.attemptId,
    writingTaskScoresTable.questionId,
  ),
  authenticatorCredentialIdUnique: uniqueIndex(
    "authenticator_credentialID_unique",
  ).on(authenticator.credentialID),
};
