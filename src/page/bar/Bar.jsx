import React from 'react'
import { ResponsiveBar } from '@nivo/bar'
import { Box, useTheme } from '@mui/material'

const data = [
  { year: 2019, Spain: 900, France: 1400, Germany: 1700 },
  { year: 2020, Spain: 1000, France: 1500, Germany: 1800 },
  { year: 2021, Spain: 1100, France: 1600, Germany: 1900 },
  { year: 2022, Spain: 1200, France: 1700, Germany: 2000 },
  { year: 2023, Spain: 1300, France: 1800, Germany: 2100 },
  { year: 2024, Spain: 1400, France: 1900, Germany: 2200 }
]

export default function BarChart() {
  const theme = useTheme()
  const isLight = theme.palette.mode === 'light'

  const colorsByKey = {
    Spain: '#6495ED',  // Blue (Primary)
    France: '#90CAF9', // Light Blue
    Germany: '#B0BEC5' // Grey
  }

  return (
    <Box sx={{ height: '75vh', bgcolor: theme.palette.background.default, p: 2, borderRadius: 2 }}>
      <ResponsiveBar
        data={data}
        keys={['Spain', 'France', 'Germany']}
        indexBy="year"
        margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
        padding={0.4}
        groupMode="stacked"
        colors={({ id }) => colorsByKey[id]}
        axisBottom={{
          tickSize: 5,
          tickPadding: 5,
          legend: 'Year',
          legendPosition: 'middle',
          legendOffset: 40
        }}
        axisLeft={{
          tickSize: 5,
          tickPadding: 5,
          legend: 'Salary (USD)',
          legendPosition: 'middle',
          legendOffset: -50
        }}
        labelSkipWidth={12}
        labelSkipHeight={12}
        legends={[
          {
            dataFrom: 'keys',
            anchor: 'bottom-right',
            direction: 'column',
            translateX: 120,
            itemsSpacing: 2,
            itemWidth: 100,
            itemHeight: 20,
            itemDirection: 'left-to-right',
            symbolSize: 20
          }
        ]}
        theme={{
          // @ts-ignore
          textColor: isLight ? '#333' : '#eee',
          tooltip: {
            container: {
              background: theme.palette.background.paper,
              color: theme.palette.text.primary
            }
          }
        }}
        role="application"
        ariaLabel="Stacked bar chart of engineer salaries"
      />
    </Box>
  )
}
