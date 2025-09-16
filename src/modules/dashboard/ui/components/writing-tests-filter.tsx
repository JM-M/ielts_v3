import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WritingType } from "@/modules/test/types";
import { useTestsFilter } from "../../hooks/use-tests-filter";

//TODO: Add question types (dynamic for each task type)
export const WritingTestsFilter = () => {
  const [{ writingType }, setFilter] = useTestsFilter();

  return (
    <Tabs
      defaultValue="academic_writing_1"
      value={writingType ?? undefined}
      onValueChange={(writingType) =>
        setFilter({ writingType: writingType as WritingType })
      }
    >
      <TabsList>
        <TabsTrigger value="academic_writing_1">Academic Task 1</TabsTrigger>
        <TabsTrigger value="general_training_writing_1">
          General Task 1
        </TabsTrigger>
        <TabsTrigger value="academic_writing_2">Task 2</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
