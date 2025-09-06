import { Box } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import React from 'react'
const columns = [
  { field: 'id', headerName: 'ID', flex: 0.5 },
  { field: 'client', headerName: 'Client', flex: 1 },
  { field: 'email', headerName: 'Email', flex: 1.5 },
  { field: 'phone', headerName: 'Phone', flex: 1 },
  { field: 'date', headerName: 'Invoice Date', flex: 1 },
  { field: 'amount', headerName: 'Amount ($)', flex: 1 },
  { field: 'status', headerName: 'Status', flex: 0.8 },
];

export default function Invoices() {
    const rows = [
  {
    id: 1,
    client: "Alice Johnson",
    email: "alice.johnson@example.com",
    phone: "(555) 123-4567",
    date: "2025-07-01",
    amount: 250.00,
    status: "Paid"
  },
  {
    id: 2,
    client: "Bob Smith",
    email: "bob.smith@example.com",
    phone: "(555) 234-5678",
    date: "2025-06-28",
    amount: 480.50,
    status: "Pending"
  },
  {
    id: 3,
    client: "Charlie Davis",
    email: "charlie.davis@example.com",
    phone: "(555) 345-6789",
    date: "2025-06-25",
    amount: 125.75,
    status: "Overdue"
  },
  {
    id: 4,
    client: "Diana Prince",
    email: "diana.prince@example.com",
    phone: "(555) 456-7890",
    date: "2025-06-20",
    amount: 799.99,
    status: "Paid"
  },
  {
    id: 5,
    client: "Ethan Hunt",
    email: "ethan.hunt@example.com",
    phone: "(555) 567-8901",
    date: "2025-06-15",
    amount: 360.00,
    status: "Pending"
  },
];

  return (
      <Box sx={{ height: 600, width: '98%', mx: 'auto' }}>
      <DataGrid  checkboxSelection
     
        
          
         
       rows={rows} columns={columns} />
    </Box>
  )
}
