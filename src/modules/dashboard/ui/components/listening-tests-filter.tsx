import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LISTENING_PARTS } from "@/modules/test/constants";
import { ListeningPart } from "@/modules/test/types";
import { useTestsFilter } from "../../hooks/use-tests-filter";

export const ListeningTestsFilter = () => {
  const [{ listeningPart }, setFilter] = useTestsFilter();

  return (
    <Tabs
      defaultValue="1"
      value={listeningPart ?? undefined}
      onValueChange={(part) =>
        setFilter({ listeningPart: part as ListeningPart })
      }
    >
      <TabsList>
        {LISTENING_PARTS.map((part) => (
          <TabsTrigger key={part} value={part.toString()}>
            Part {part}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
