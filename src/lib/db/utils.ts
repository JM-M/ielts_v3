import { getTableColumns, sql } from "drizzle-orm";
import {
  getTableConfig,
  PgTable,
  PgUpdateSetSource,
} from "drizzle-orm/pg-core";

export const conflictUpdateSetAllColumns = <TTable extends PgTable>(
  table: TTable,
): PgUpdateSetSource<TTable> => {
  const columns = getTableColumns(table);
  const { name: tableName } = getTableConfig(table);
  const conflictUpdateSet = Object.entries(columns).reduce(
    (acc, [columnName, columnInfo]) => {
      if (!columnInfo.default) {
        // @ts-expect-error - TODO: Fix this type error
        acc[columnName] = sql.raw(
          `COALESCE(excluded.${columnInfo.name}, ${tableName}.${columnInfo.name})`,
        );
      }
      return acc;
    },
    {},
  ) as PgUpdateSetSource<TTable>;
  return conflictUpdateSet;
};
