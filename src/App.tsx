import React from "react";
import DynamicTable from "./components/DynamicTable";
import sampleData from "./data/sampleData.json";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { ColumnDef } from "./components/DynamicTable/types";

type Row = {
  id: number;
  name: string;
  age: number;
  email: string;
  joined: string;
};

function App() {
  const columns: ColumnDef<Row>[] = [
    { key: "id", label: "ID", sortable: true },
    { key: "name", label: "Name", sortable: true },
    { key: "age", label: "Age", sortable: true },
    {
      key: "email",
      label: "Email",
      sortable: false,
      cellRenderer: (value) => (
        <a href={`mailto:${String(value)}`}>{String(value)}</a>
      ),
    },
    {
      key: "joined",
      label: "Joined Date",
      sortable: true,
      cellRenderer: (value) => (
        <span>{new Date(value).toLocaleDateString()}</span>
      ),
    },
  ];

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dynamic Table (MUI) - TypeScript
      </Typography>

      <Box sx={{ mb: 4 }}>
        <DynamicTable<Row>
          data={sampleData as Row[]}
          columns={columns}
          defaultSort={{ key: "id", direction: "asc" }}
        />
      </Box>

      <Typography variant="h6" gutterBottom>
        Auto columns (no columns prop)
      </Typography>
      <DynamicTable<Row> data={sampleData as Row[]} />
    </Container>
  );
}

export default App;
