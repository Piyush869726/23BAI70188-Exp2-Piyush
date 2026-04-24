import { Box, Typography, Button } from '@mui/material'

function HeroSection() {
  return (
    <Box sx={{ textAlign: 'center', py: 8, backgroundColor: '#f5f5f5' }}>
      <Typography variant="h3" gutterBottom>
        Build Faster with StartupX
      </Typography>
      <Typography variant="h6" color="text.secondary">
        A modern platform for modern developers
      </Typography>
      <Button variant="contained" sx={{ mt: 3 }}>
        Get Started
      </Button>
    </Box>
  )
}

export default HeroSection
