import { Card, CardContent, Typography, Grid } from '@mui/material'

function CardComponent() {
  return (
    <Grid container spacing={3} sx={{ p: 4 }}>
      {['Fast', 'Secure', 'Scalable'].map((item) => (
        <Grid item xs={12} md={4} key={item}>
          <Card>
            <CardContent>
              <Typography variant="h5">{item}</Typography>
              <Typography variant="body2" color="text.secondary">
                Our platform is {item.toLowerCase()} and reliable.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}

export default CardComponent
