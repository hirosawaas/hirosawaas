import React, { useEffect, useMemo, useState } from "react";
import { ColumnDef, SortDirection } from "./types";
import { safeStringify, sortData } from "./utils";

// MUI components
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import TableSortLabel from "@mui/material/TableSortLabel";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

type Props<T extends Record<string, any>> = {
  data: T[];
  columns?: ColumnDef<T>[];
  defaultSort?: { key: string; direction?: SortDirection };
};

export default function DynamicTable<T extends Record<string, any>>({
  data,
  columns,
  defaultSort,
}: Props<T>) {
  if (!Array.isArray(data)) {
    return (
      <Typography color="error">
        Invalid data: expected an array of objects.
      </Typography>
    );
  }

  const resolvedColumns: ColumnDef<T>[] = useMemo(() => {
    if (Array.isArray(columns) && columns.length > 0) {
      return columns.map((col) => ({ sortable: true, ...col }));
    }
    const first = data.find((d) => d && typeof d === "object");
    if (!first) return [];
    return (Object.keys(first) as Array<keyof T & string>).map((key) => ({
      key,
      label: key,
      sortable: true,
    }));
  }, [columns, data]);

  const [sortKey, setSortKey] = useState<string | null>(
    defaultSort?.key ?? null
  );
  const [sortDir, setSortDir] = useState<SortDirection>(
    defaultSort?.direction ?? "asc"
  );

  useEffect(() => {
    if (defaultSort && defaultSort.key) {
      setSortKey(defaultSort.key);
      setSortDir(defaultSort.direction ?? "asc");
    }
  }, [defaultSort]);

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    const keyExists = resolvedColumns.some((c) => c.key === sortKey);
    if (!keyExists) return data;
    try {
      return sortData<T>(data, sortKey, sortDir);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("Sort failed", e);
      return data;
    }
  }, [data, sortKey, sortDir, resolvedColumns]);

  function handleSortRequest(key: string, sortable = true) {
    if (!sortable) return;
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  return (
    <TableContainer component={Paper} sx={{ maxHeight: 600 }}>
      <Table stickyHeader aria-label="dynamic table">
        <TableHead>
          <TableRow>
            {resolvedColumns.map((col) => (
              <TableCell
                key={col.key}
                sortDirection={sortKey === col.key ? sortDir : false}
              >
                {col.sortable ? (
                  <TableSortLabel
                    active={sortKey === col.key}
                    direction={sortKey === col.key ? sortDir : "asc"}
                    onClick={() => handleSortRequest(col.key, col.sortable)}
                  >
                    {col.label ?? col.key}
                  </TableSortLabel>
                ) : (
                  <Box>{col.label ?? col.key}</Box>
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {sortedData.length === 0 ? (
            <TableRow>
              <TableCell colSpan={resolvedColumns.length}>
                <Typography variant="body2">No data</Typography>
              </TableCell>
            </TableRow>
          ) : (
            sortedData.map((row, rowIndex) => (
              <TableRow hover key={(row as any).id ?? rowIndex}>
                {resolvedColumns.map((col) => (
                  <TableCell key={col.key}>
                    {col.cellRenderer
                      ? col.cellRenderer((row as any)[col.key], row)
                      : safeStringify((row as any)[col.key])}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
