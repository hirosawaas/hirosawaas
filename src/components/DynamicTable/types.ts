export type SortDirection = 'asc' | 'desc';

export type ColumnDef<T = Record<string, any>> = {
  key: keyof T & string;
  label?: string;
  sortable?: boolean;
  cellRenderer?: (value: any, row: T) => React.ReactNode;
};