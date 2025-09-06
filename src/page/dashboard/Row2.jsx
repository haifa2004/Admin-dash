import { Box, Paper, Stack, Typography } from '@mui/material'
import Ligne from '../../page/ligne/Ligne'
import React from 'react'

export default function Row2() {
  return (
    <Stack direction="row" spacing={2} sx={{ px: 3, py: 2 }}>
        {/* Revenue Chart Section */}
  <Paper
    sx={{
      flexGrow: 1,
      height: '45vh',
      p: 2,
      display: 'flex',
      flexDirection: 'column',
    }}
    elevation={3}
  >
    <Typography variant="h6" fontWeight="bold" color="secondary">
      Revenue Generated
    </Typography>
    <Typography variant="h5" color="text.secondary">
      $59,342.32
    </Typography>

    {/* Chart area takes all remaining space */}
      <Ligne isDahboard={true} />
    
  </Paper>

      {/* Transactions List */}
      <Paper
        sx={{
          width: 300,
          height: '45vh',
          p: 2,
          overflowY: 'auto',
        }}
        elevation={3}
      >
        <Typography variant="h6" fontWeight="bold" color="secondary">
          Recent Transactions
        </Typography>

        {/* Example Transactions */}
        {[
          { id: '01e4dsaewf', name: 'johndoe', date: '2021-09-01', amount: '$43.91' },
          { id: '0315dsaaef', name: 'jackdower', date: '2022-04-01', amount: '$133.45' },
          { id: '01e4dsaef', name: 'aberdohnny', date: '2021-09-01', amount: '$43.95' },
          { id: '51034szvfew', name: 'goodmanave', date: '2022-11-05', amount: '$200.95' },
        ].map((tx, i) => (
          <Box key={i} sx={{ mt: 2 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography fontWeight="bold">{tx.id}</Typography>
                <Typography variant="body2">{tx.name}</Typography>
              </Box>
              <Box textAlign="right">
                <Typography variant="body2">{tx.date}</Typography>
                <Box
                  component="span"
                  sx={{
                    backgroundColor: '#f44336',
                    color: 'white',
                    px: 1.2,
                    py: 0.5,
                    borderRadius: 1,
                    fontWeight: 'bold',
                    fontSize: '0.85rem',
                  }}
                >
                  {tx.amount}
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
      </Paper>
    </Stack>
  )
}
