import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SPEAKING_PARTS } from "@/modules/test/constants";
import { SpeakingPart } from "@/modules/test/types";
import { useTestsFilter } from "../../hooks/use-tests-filter";

export const SpeakingTestsFilter = () => {
  const [{ speakingPart }, setFilter] = useTestsFilter();

  return (
    <Tabs
      defaultValue="1"
      value={speakingPart ?? undefined}
      onValueChange={(part) =>
        setFilter({ speakingPart: part as SpeakingPart })
      }
    >
      <TabsList>
        {SPEAKING_PARTS.map((part) => (
          <TabsTrigger key={part} value={part.toString()}>
            Part {part}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
