import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const SpeakingTestsFilter = () => {
  return (
    <Tabs defaultValue="part-1">
      <TabsList>
        <TabsTrigger value="part-1">Part 1</TabsTrigger>
        <TabsTrigger value="part-2">Part 2</TabsTrigger>
        <TabsTrigger value="part-3">Part 3</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
