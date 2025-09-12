import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const ListeningTestsFilter = () => {
  const parts = Array.from({ length: 4 }, (_, i) => ({
    value: `part-${i + 1}`,
    label: `Part ${i + 1}`,
  }));

  return (
    <Tabs defaultValue="part-1">
      <TabsList>
        {parts.map((section) => (
          <TabsTrigger key={section.value} value={section.value}>
            {section.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
