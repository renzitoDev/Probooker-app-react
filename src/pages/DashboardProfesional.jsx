import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function DashboardProfesional() {
  const navigate = useNavigate();
  const nombre = localStorage.getItem('nombre') || 'Profesional';

  return (
    <Box sx={{ maxWidth: 1000, m: 'auto', p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Panel de Control
      </Typography>
      <Typography variant="h6" sx={{ mb: 4 }}>
        ¡Bienvenido, {nombre}!
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Mis Servicios
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                Administra los servicios que ofreces a tus clientes.
              </Typography>
              <Button
                variant="contained"
                onClick={() => navigate('/servicios-profesional')}
              >
                Gestionar mis servicios
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Mis Reservas
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                Consulta y gestiona las citas programadas.
              </Typography>
              <Button
                variant="contained"
                onClick={() => navigate('/panel-citas')}
              >
                Ver panel de reservas
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
