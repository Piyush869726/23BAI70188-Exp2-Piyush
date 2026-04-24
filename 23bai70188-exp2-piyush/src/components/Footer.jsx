import { Box, Typography } from '@mui/material'

function Footer() {
  return (
    <Box sx={{ textAlign: 'center', py: 3, backgroundColor: '#1976d2', color: 'white' }}>
      <Typography variant="body2">
        © 2026 StartupX. All rights reserved.
      </Typography>
    </Box>
  )
}

export default Footer
