import React from 'react'
import { Box, Paper, Typography, Stack, useTheme } from '@mui/material'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import PointOfSaleIcon from '@mui/icons-material/PointOfSale'
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt'
import TrafficIcon from '@mui/icons-material/Traffic'
import { ResponsivePie } from '@nivo/pie'

const Donut = ({ value, color, theme }) => (
  <Box sx={{ width: 60, height: 60 }}>
    <ResponsivePie
      data={[
        { id: 'progress', value, color },
        {
          id: 'rest',
          value: 100 - value,
          color: theme.palette.mode === 'light' ? '#6495ED' : '#90caf9',
        },
      ]}
      innerRadius={0.75}
      padAngle={1}
      cornerRadius={2}
      enableArcLabels={false}
      enableArcLinkLabels={false}
      isInteractive={false}
      colors={({ data }) => data.color}
    />
  </Box>
)

const StatCard = ({ icon, value, label, percent, color }) => {
  const theme = useTheme()
  return (
    <Paper
      elevation={3}
      sx={{
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        p: 2,
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
       
      }}
    >
      <Box>
        <Box sx={{ color, mb: 1 }}>{icon}</Box>
        <Typography variant="h6" fontWeight="bold">{value}</Typography>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
      </Box>
      <Box textAlign="center">
        <Donut value={percent} color={color} theme={theme} />
        <Typography variant="body2" color="success.main">+{percent}%</Typography>
      </Box>
    </Paper>
  )
}
export default function Row1() {
  return (
             <Box sx={{ width: '100%', p: 3 }}>
      <Stack direction="row" spacing={2}>
        <StatCard icon={<MailOutlineIcon />} value="12,361" label="Emails Sent" percent={14} color="#f48fb1" />
        <StatCard icon={<PointOfSaleIcon />} value="431,225" label="Sales obtained" percent={21} color="#ff9800" />
        <StatCard icon={<PersonAddAltIcon />} value="32,441" label="New Clients" percent={5} color="#81c784" />
        <StatCard icon={<TrafficIcon />} value="1,325,134" label="Traffic Received" percent={43} color="#4db6ac" />
      </Stack>
    </Box>
  )
}
