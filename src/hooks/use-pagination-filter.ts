import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/constants/api";
import { parseAsInteger, useQueryStates } from "nuqs";

export const usePaginationFilter = () => {
  return useQueryStates({
    page: parseAsInteger
      .withDefault(DEFAULT_PAGE)
      .withOptions({ shallow: true }),
    pageSize: parseAsInteger
      .withDefault(DEFAULT_PAGE_SIZE)
      .withOptions({ shallow: true }),
  });
};
