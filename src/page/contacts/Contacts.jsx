import { Box} from '@mui/material';
import { DataGrid} from '@mui/x-data-grid';
import React from 'react';
import { Toolbar, ToolbarButton } from '@mui/x-data-grid';

const columns = [
  { field: 'id', headerName: 'ID', flex: 0.5 },
  { field: 'name', headerName: 'Name', flex: 1 },
  { field: 'email', headerName: 'Email', flex: 1.5 },
  { field: 'age', headerName: 'Age', flex: 0.5 },
  { field: 'phone', headerName: 'Phone', flex: 1 },
  { field: 'address', headerName: 'Address', flex: 2 },
  { field: 'city', headerName: 'City', flex: 1 },
  { field: 'zipCode', headerName: 'Zip Code', flex: 0.7 },
  { field: 'registrarId', headerName: 'Registrar ID', flex: 1 },
];

const rows = [
  {
    id: 8,
    name: "Luna Clearwater",
    email: "luna.clearwater@example.com",
    age: 29,
    phone: "(415)123-9876",
    address: "812 Moonlight Rd, Crescent City, CA",
    city: "Crescent City",
    zipCode: "95531",
    registrarId: 874521,
  },
  {
    id: 9,
    name: "Theo Lancaster",
    email: "theo.lancaster@example.com",
    age: 41,
    phone: "(301)678-2221",
    address: "2207 Rosewood Blvd, Baltimore, MD",
    city: "Baltimore",
    zipCode: "21201",
    registrarId: 358914,
  },
  {
    id: 10,
    name: "Amara Solis",
    email: "amara.solis@example.com",
    age: 33,
    phone: "(646)221-3345",
    address: "497 Solaris Ave, Brooklyn, NY",
    city: "Brooklyn",
    zipCode: "11201",
    registrarId: 562039,
  },
  {
    id: 11,
    name: "Kai Thorne",
    email: "kai.thorne@example.com",
    age: 27,
    phone: "(773)892-4421",
    address: "909 Ember St, Chicago, IL",
    city: "Chicago",
    zipCode: "60611",
    registrarId: 239812,
  },
  {
    id: 12,
    name: "Elara Moon",
    email: "elara.moon@example.com",
    age: 22,
    phone: "(718)892-1133",
    address: "1721 Nova Pkwy, Queens, NY",
    city: "Queens",
    zipCode: "11432",
    registrarId: 994832,
  },
  {
    id: 13,
    name: "Julian Frost",
    email: "julian.frost@example.com",
    age: 38,
    phone: "(206)481-3341",
    address: "6137 Pine Hollow Rd, Seattle, WA",
    city: "Seattle",
    zipCode: "98101",
    registrarId: 711345,
  },
  {
    id: 14,
    name: "Ivy Rivers",
    email: "ivy.rivers@example.com",
    age: 45,
    phone: "(212)559-6632",
    address: "88 Riverline Dr, Manhattan, NY",
    city: "Manhattan",
    zipCode: "10004",
    registrarId: 663277,
  },
  {
    id: 15,
    name: "Milo Hart",
    email: "milo.hart@example.com",
    age: 36,
    phone: "(305)668-1934",
    address: "2034 Coral Way, Miami, FL",
    city: "Miami",
    zipCode: "33145",
    registrarId: 558912,
  },
  {
    id: 16,
    name: "Aria Vale",
    email: "aria.vale@example.com",
    age: 31,
    phone: "(503)729-7741",
    address: "4731 Forest Glen Dr, Portland, OR",
    city: "Portland",
    zipCode: "97205",
    registrarId: 122048,
  },
  {
    id: 17,
    name: "Rowan Knox",
    email: "rowan.knox@example.com",
    age: 39,
    phone: "(215)337-8821",
    address: "330 Liberty St, Philadelphia, PA",
    city: "Philadelphia",
    zipCode: "19107",
    registrarId: 330829,
  }
];

export default function Contacts() {
  return (
    <Box sx={{ height: 600, width: '98%', mx: 'auto' }}>
      <DataGrid 
     
        
          
         
       rows={rows} columns={columns} />
    </Box>
  );
}
