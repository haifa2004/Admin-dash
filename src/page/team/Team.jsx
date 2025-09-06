import { Box, Typography, useTheme } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import React from 'react';
import AssistantIcon from '@mui/icons-material/Assistant';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PersonIcon from '@mui/icons-material/Person';
const rows = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', age: 25, phone: '123-456-7890', access: 'admin' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', age: 30, phone: '987-654-3210', access: 'user' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', age: 28, phone: '456-789-1230', access: 'manager' },
  { id: 4, name: 'Diana Prince', email: 'diana@example.com', age: 32, phone: '321-654-9870', access: 'admin' },
  { id: 5, name: 'Ethan Hunt', email: 'ethan@example.com', age: 35, phone: '654-321-0987', access: 'user' },
  { id: 6, name: 'Fiona Scott', email: 'fiona@example.com', age: 29, phone: '789-012-3456', access: 'user' },
  { id: 7, name: 'George Miller', email: 'george@example.com', age: 40, phone: '890-123-4567', access: 'manager' },
];

export default function Team() {
  const theme = useTheme();
const columns = [
  { field: 'id', headerName: 'ID', headerAlign: 'center', align: 'center', flex: 1 },
  { field: 'name', headerName: 'Name', headerAlign: 'center', align: 'center', flex: 1 },
  { field: 'email', headerName: 'Email', headerAlign: 'center', align: 'center', flex: 1 },
  { field: 'age', headerName: 'Age', headerAlign: 'center', align: 'center', flex: 1 },
  { field: 'phone', headerName: 'Phone', headerAlign: 'center', align: 'center', flex: 1 },
  {
    field: 'access',
    headerName: 'Access',
    headerAlign: 'center',
    align: 'center',
    flex: 1,
    renderCell: ({ row: { access } }) => {
      return (
        <Box
          sx={{
            borderRadius: '3px',
            textAlign: 'center',
            backgroundColor: 
            access==="admin"?theme.palette.primary.dark: access==="manager"?theme.palette.secondary.dark:"#3da58a",
            display: 'flex',
            justifyContent: 'space-evenly',
            color: 'white',
            padding: '5px',
            width: '99px',
          }}
        >
  {access === 'admin' ? (
    <AdminPanelSettingsIcon />
  ) : access === 'manager' ? (
    <AssistantIcon />
  ) : (
    <PersonIcon />
  )}          <Typography variant="body2">{access}</Typography>
        </Box>
      );
    },
  },
];

  return (
    
      <
// @ts-ignore
      Box style={{ height: 600, width: '98%' ,mx:"auto"}}>
        <DataGrid rows={rows} 
// @ts-ignore
        columns={columns} />
      </Box>
    
  );
}
