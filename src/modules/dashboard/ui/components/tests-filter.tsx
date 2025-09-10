import { useTestsFilter } from "../../hooks/use-tests-filter";
import { FullTestsFilter } from "./full-tests-filter";
import { ListeningTestsFilter } from "./listening-tests-filter";
import { ReadingTestsFilter } from "./reading-tests-filter";
import { SpeakingTestsFilter } from "./speaking-tests-filter";
import { WritingTestsFilter } from "./writing-tests-filter";

export const TestsFilter = () => {
  const [{ type }] = useTestsFilter();

  if (type === "full_test") return <FullTestsFilter />;
  if (type === "writing") return <WritingTestsFilter />;
  if (type === "speaking") return <SpeakingTestsFilter />;
  if (type === "reading") return <ReadingTestsFilter />;
  if (type === "listening") return <ListeningTestsFilter />;

  return null;
};
