import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const ListeningTestsFilter = () => {
  return (
    <Tabs defaultValue="section-1">
      <TabsList>
        <TabsTrigger value="section-1">Section 1</TabsTrigger>
        <TabsTrigger value="section-2">Section 2</TabsTrigger>
        <TabsTrigger value="section-3">Section 3</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
