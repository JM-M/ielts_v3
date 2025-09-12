import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const ReadingTestsFilter = () => {
  const passages = Array.from({ length: 3 }, (_, i) => ({
    value: `passage-${i + 1}`,
    label: `Passage ${i + 1}`,
  }));

  return (
    <Tabs defaultValue="passage-1">
      <TabsList>
        {passages.map((passage) => (
          <TabsTrigger key={passage.value} value={passage.value}>
            {passage.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
