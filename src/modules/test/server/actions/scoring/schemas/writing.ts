import { z } from "zod";

// Schema for structured output from LLM
export const WritingScoreSchema = z.object({
  bandScore: z.number().min(0).max(9).describe("Overall band score from 0-9"),
  taskAchievement: z.object({
    score: z.number().min(0).max(9).describe("Task Achievement score"),
    comments: z.string().describe("Detailed comments on task achievement"),
    strengths: z.array(z.string()).describe("Strengths for task achievement"),
    weaknesses: z.array(z.string()).describe("Weaknesses for task achievement"),
  }),
  coherenceAndCohesion: z.object({
    score: z.number().min(0).max(9).describe("Coherence and Cohesion score"),
    comments: z
      .string()
      .describe("Detailed comments on coherence and cohesion"),
    strengths: z
      .array(z.string())
      .describe("Strengths for coherence and cohesion"),
    weaknesses: z
      .array(z.string())
      .describe("Weaknesses for coherence and cohesion"),
  }),
  lexicalResource: z.object({
    score: z.number().min(0).max(9).describe("Lexical Resource score"),
    comments: z
      .string()
      .describe("Detailed comments on vocabulary and word choice"),
    strengths: z.array(z.string()).describe("Strengths for lexical resource"),
    weaknesses: z.array(z.string()).describe("Weaknesses for lexical resource"),
  }),
  grammaticalRangeAndAccuracy: z.object({
    score: z
      .number()
      .min(0)
      .max(9)
      .describe("Grammatical Range and Accuracy score"),
    comments: z
      .string()
      .describe("Detailed comments on grammar and sentence structure"),
    strengths: z
      .array(z.string())
      .describe("Strengths for grammatical range and accuracy"),
    weaknesses: z
      .array(z.string())
      .describe("Weaknesses for grammatical range and accuracy"),
  }),
  overallComments: z
    .string()
    .describe("Overall examiner comments and recommendations"),
  strengths: z.array(z.string()).describe("Key strengths of the essay"),
  areasForImprovement: z
    .array(z.string())
    .describe("Areas that need improvement"),
  wordCount: z.number().describe("Word count of the essay"),
  // UI-specific data structures
  chartData: z
    .array(
      z.object({
        criteria: z.string(),
        score: z.number(),
      }),
    )
    .describe("Chart data for UI display"),
  recommendations: z
    .array(z.string())
    .describe("Specific recommendations for improvement"),
});

export type WritingScore = z.infer<typeof WritingScoreSchema>;
