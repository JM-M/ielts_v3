import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const ReadingTestsFilter = () => {
  return (
    <Tabs defaultValue="passage-1">
      <TabsList>
        <TabsTrigger value="passage-1">Passage 1</TabsTrigger>
        <TabsTrigger value="passage-2">Passage 2</TabsTrigger>
        <TabsTrigger value="passage-3">Passage 3</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
