import { TEST_TYPES } from "@/modules/test/constants";
import { parseAsStringEnum, useQueryStates } from "nuqs";

export const useTestTypeFilter = () => {
  return useQueryStates({
    testType: parseAsStringEnum([...TEST_TYPES]).withDefault("full_test"),
  });
};
