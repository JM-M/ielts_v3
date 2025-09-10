import { TEST_TYPES } from "@/modules/test/constants";
import { parseAsStringEnum, useQueryStates } from "nuqs";

export const useTestsFilter = () => {
  return useQueryStates({
    type: parseAsStringEnum([...TEST_TYPES]).withDefault("full_test"),
  });
};
