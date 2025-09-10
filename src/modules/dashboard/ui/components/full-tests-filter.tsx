import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const FullTestsFilter = () => {
  return (
    <Tabs defaultValue="academic">
      <TabsList>
        <TabsTrigger value="academic">Academic</TabsTrigger>
        <TabsTrigger value="general-training">General Training</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
