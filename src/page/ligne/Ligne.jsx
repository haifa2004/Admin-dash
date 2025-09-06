import React from 'react'
import { Box, useTheme } from '@mui/material'
import { ResponsiveLine } from '@nivo/line'

const data = [
  {
    id: 'japan',
    data: [
      { x: 'plane', y: 169 },
      { x: 'helicopter', y: 154 },
      { x: 'boat', y: 260 },
      { x: 'train', y: 282 },
      { x: 'subway', y: 210 },
      { x: 'bus', y: 119 },
      { x: 'car', y: 276 },
      { x: 'moto', y: 241 },
      { x: 'bicycle', y: 148 },
      { x: 'horse', y: 96 },
      { x: 'skateboard', y: 186 },
      { x: 'others', y: 111 }
    ]
  },
  {
    id: 'france',
    data: [
      { x: 'plane', y: 197 },
      { x: 'helicopter', y: 117 },
      { x: 'boat', y: 237 },
      { x: 'train', y: 296 },
      { x: 'subway', y: 54 },
      { x: 'bus', y: 252 },
      { x: 'car', y: 233 },
      { x: 'moto', y: 229 },
      { x: 'bicycle', y: 244 },
      { x: 'horse', y: 191 },
      { x: 'skateboard', y: 21 },
      { x: 'others', y: 162 }
    ]
  },
  {
    id: 'us',
    data: [
      { x: 'plane', y: 4 },
      { x: 'helicopter', y: 151 },
      { x: 'boat', y: 66 },
      { x: 'train', y: 288 },
      { x: 'subway', y: 257 },
      { x: 'bus', y: 17 },
      { x: 'car', y: 253 },
      { x: 'moto', y: 13 },
      { x: 'bicycle', y: 261 },
      { x: 'horse', y: 257 },
      { x: 'skateboard', y: 169 },
      { x: 'others', y: 268 }
    ]
  },
  {
    id: 'germany',
    data: [
      { x: 'plane', y: 177 },
      { x: 'helicopter', y: 223 },
      { x: 'boat', y: 37 },
      { x: 'train', y: 208 },
      { x: 'subway', y: 166 },
      { x: 'bus', y: 174 },
      { x: 'car', y: 245 },
      { x: 'moto', y: 216 },
      { x: 'bicycle', y: 1 },
      { x: 'horse', y: 175 },
      { x: 'skateboard', y: 259 },
      { x: 'others', y: 88 }
    ]
  },
  {
    id: 'norway',
    data: [
      { x: 'plane', y: 220 },
      { x: 'helicopter', y: 216 },
      { x: 'boat', y: 87 },
      { x: 'train', y: 287 },
      { x: 'subway', y: 141 },
      { x: 'bus', y: 254 },
      { x: 'car', y: 158 },
      { x: 'moto', y: 263 },
      { x: 'bicycle', y: 119 },
      { x: 'horse', y: 274 },
      { x: 'skateboard', y: 2 },
      { x: 'others', y: 263 }
    ]
  }
]

export default function Ligne({isDahboard=false}) {
  const theme = useTheme()

  // Define colors for each series using theme.primary.main and some variation
  const colors = [
    theme.palette.primary.main,
    theme.palette.mode === 'light' ? '#4a90e2' : '#82b1ff',
    theme.palette.mode === 'light' ? '#8c9eff' : '#536dfe',
    theme.palette.mode === 'light' ? '#aab6fe' : '#9fa8da',
    theme.palette.mode === 'light' ? '#c5cae9' : '#c5cae9',
  ]

  return (
    <Box sx={{ height: '75vh' }}>
      <ResponsiveLine
        data={data}
        margin={{ top: 50, right: 110, bottom: 80, left: 60 }}
        xScale={{ type: 'point' }}
        yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
        axisBottom={{
          legend: 'Transportation',
          legendOffset: 36,
          legendPosition: 'middle',
          tickRotation: -45
        }}
        axisLeft={{
          legend: 'Count',
          legendOffset: -40,
          legendPosition: 'middle'
        }}
        colors={colors}
        pointSize={10}
        pointColor={{ from: 'color', modifiers: [] }}
        pointBorderWidth={2}
        pointBorderColor={{ from: 'color', modifiers: [] }}
        pointLabelYOffset={-12}
        enableGridX={false}
        enableGridY={true}
        enablePoints={true}
        enableCrosshair={true}
        useMesh={true}
        legends={[
          {
            anchor: 'bottom-right',
            direction: 'column',
            translateX: 100,
            itemWidth: 80,
            itemHeight: 22,
            symbolShape: 'circle'
          }
        ]}
      />
    </Box>
  )
}
