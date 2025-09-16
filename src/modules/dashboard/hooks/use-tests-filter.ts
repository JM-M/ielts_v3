import {
  IELTS_TYPES,
  LISTENING_PARTS,
  READING_PARTS,
  SPEAKING_PARTS,
  TEST_TYPES,
  WRITING_TYPES,
} from "@/modules/test/constants";
import { parseAsStringEnum, useQueryStates } from "nuqs";

export const useTestsFilter = () => {
  return useQueryStates({
    type: parseAsStringEnum([...TEST_TYPES])
      .withDefault("full_test")
      .withOptions({ clearOnDefault: true }),
    IELTSType: parseAsStringEnum([...IELTS_TYPES])
      .withDefault("academic")
      .withOptions({ clearOnDefault: true }),
    speakingPart: parseAsStringEnum([...SPEAKING_PARTS])
      .withDefault("1")
      .withOptions({ clearOnDefault: true }),
    writingType: parseAsStringEnum([...WRITING_TYPES]).withDefault(
      "academic_writing_1",
    ),
    listeningPart: parseAsStringEnum([...LISTENING_PARTS])
      .withDefault("1")
      .withOptions({ clearOnDefault: true }),
    readingPart: parseAsStringEnum([...READING_PARTS])
      .withDefault("1")
      .withOptions({ clearOnDefault: true }),
  });
};
