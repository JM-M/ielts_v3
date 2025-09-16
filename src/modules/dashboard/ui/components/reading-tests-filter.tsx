import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { READING_PARTS } from "@/modules/test/constants";
import { ReadingPart } from "@/modules/test/types";
import { useTestsFilter } from "../../hooks/use-tests-filter";

export const ReadingTestsFilter = () => {
  const [{ readingPart }, setFilter] = useTestsFilter();

  return (
    <Tabs
      defaultValue="1"
      value={readingPart ?? undefined}
      onValueChange={(part) => setFilter({ readingPart: part as ReadingPart })}
    >
      <TabsList>
        {READING_PARTS.map((part) => (
          <TabsTrigger key={part} value={part.toString()}>
            Passage {part}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
