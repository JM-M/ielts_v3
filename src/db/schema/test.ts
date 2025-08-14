import {
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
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

// Test table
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
  content: text("content").notNull(),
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
    enum: [
      "yes_no",
      "true_false",
      "single_mcq",
      "multiple_mcq",
      "completion",
      "matching",
      "flow_chart",
      "diagram",
      "short_answer",
      "academic_writing_1",
      "academic_writing_2",
      "speaking_part_1",
      "speaking_part_2",
      "speaking_part_3",
    ],
  })
    .notNull()
    .$type<QuestionType>(),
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
  part: text("part").notNull(),
  contentJSONstring: text("content_json_string").notNull(),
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
