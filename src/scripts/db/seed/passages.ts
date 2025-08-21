import { db } from "@/db";
import { passage } from "@/db/schema/test";
import { v4 as uuidv4 } from "uuid";

export async function seedPassages(testId: string) {
  // Create passages
  const passages = [
    {
      id: uuidv4(),
      testId,
      part: "1",
      title: "Academic Reading Passage 1",
      content:
        "The history of artificial intelligence dates back to ancient times when philosophers first contemplated the nature of human thought and consciousness. The modern era of AI began in the 1950s with the development of the first computer programs designed to simulate human intelligence. These early systems were based on symbolic logic and rule-based reasoning, marking the beginning of what would become a revolutionary field in computer science.",
    },
    {
      id: uuidv4(),
      testId,
      part: "2",
      title: "Academic Reading Passage 2",
      content:
        "Climate change represents one of the most significant challenges facing humanity in the 21st century. Scientific evidence overwhelmingly supports the conclusion that human activities, particularly the burning of fossil fuels, are the primary drivers of global warming. The consequences of climate change include rising sea levels, more frequent extreme weather events, and disruptions to ecosystems worldwide.",
    },
    {
      id: uuidv4(),
      testId,
      part: "3",
      title: "Academic Reading Passage 3",
      content:
        "The development of renewable energy technologies has accelerated dramatically in recent decades, driven by concerns about climate change and energy security. Solar power, wind energy, and other renewable sources now provide a growing share of global electricity generation. These technologies offer the promise of sustainable energy production with minimal environmental impact.",
    },
  ];

  console.log("📚 Creating passages...");
  const insertedPassages = await db
    .insert(passage)
    .values(passages)
    .returning();

  console.log(`✅ Created ${insertedPassages.length} passages`);
  return insertedPassages;
}
