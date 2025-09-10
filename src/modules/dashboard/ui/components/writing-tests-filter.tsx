import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

//TODO: Add question types (dynamic for each task type)
export const WritingTestsFilter = () => {
  return (
    <Tabs defaultValue="academic-task-1">
      <TabsList>
        <TabsTrigger value="academic-task-1">Academic Task 1</TabsTrigger>
        <TabsTrigger value="general-task-1">General Task 1</TabsTrigger>
        <TabsTrigger value="task-2">Task 2</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
