import React from 'react'
import Row1 from "./Row1"
import Row2 from "./Row2"
import Row3 from "./Row3"
import {Box, Button } from '@mui/material'
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined'
export default function Dashboard() {
  return (
    <div>
     <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
      <Button
        variant="outlined"
        startIcon={<DownloadOutlinedIcon />}
        sx={{
          borderColor: '#6495ED',
          color: '#6495ED',
          '&:hover': {
            borderColor: '#4169E1',
            backgroundColor: '#e3f2fd',
          }
        }}
      >
        Download Reports
      </Button>
    </Box>
      <Row1/>
      <Row2/>
      <Row3/>
    </div>
  )
}
