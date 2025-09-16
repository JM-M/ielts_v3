import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTestsFilter } from "../../hooks/use-tests-filter";

export const FullTestsFilter = () => {
  const [{ IELTSType }, setFilter] = useTestsFilter();

  return (
    <Tabs
      defaultValue="academic"
      value={IELTSType}
      onValueChange={(IELTSType) => setFilter({ IELTSType })}
    >
      <TabsList>
        <TabsTrigger value="academic">Academic</TabsTrigger>
        <TabsTrigger value="general-training">General Training</TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
