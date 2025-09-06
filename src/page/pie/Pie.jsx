import React from 'react'
import { ResponsivePie } from '@nivo/pie'
import { Box, useTheme } from '@mui/material'
const data = [
  { id: 'TechCorp', value: 450, color: '#6495ED' },      // Blue
  { id: 'HealthPlus', value: 320, color: '#90CAF9' },    // Light Blue
  { id: 'GreenEnergy', value: 210, color: '#B0BEC5' },   // Grey
  { id: 'FinServe', value: 150, color: '#78909C' },      // Darker Grey Blue
  { id: 'EduWorld', value: 100, color: '#CFD8DC' }       // Light Grey Blue
];


export default function Pie() {
  const theme = useTheme()

  return (
    <Box sx={{ height: '75vh', bgcolor: theme.palette.background.default, p: 2, borderRadius: 2 }}>
      <ResponsivePie
        data={data}
        colors={({ data }) => data.color} // Use predefined colors
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.5}
        padAngle={0.6}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor={theme.palette.mode === 'light' ? '#333' : '#ddd'}
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        legends={[
          {
            anchor: 'bottom',
            direction: 'row',
            translateY: 56,
            itemWidth: 100,
            itemHeight: 18,
            itemTextColor: theme.palette.text.primary,
            symbolShape: 'circle'
          }
        ]}
      />
    </Box>
  )
}
