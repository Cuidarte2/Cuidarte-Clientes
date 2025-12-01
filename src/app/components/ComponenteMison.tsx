"use client";
import {
  Box,
  Typography,
  CardMedia,
  Stack,
} from '@mui/material';
import {MotionTypography} from './MotionTypography';
export default function ComponenteMision() {
 
  return (
 <Box textAlign="center" mb={{ xs: 4, md: 6 }} px={{ xs: 2, md: 0 }}>
            <MotionTypography
              variant="h4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ color: 'primary.dark', scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200 }}
              gutterBottom
              sx={{ cursor: 'pointer' }}
            >
              Nuestra Misión
            </MotionTypography>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={4}
              alignItems="center"
              justifyContent="center"
            >
              <Box sx={{ maxWidth: 600, mx: 'auto', mb: 2 }}>
                <CardMedia
                  component="img"
                  image="/fondo-cuidarte.png"
                  alt="Imagen representando la visión"
                  sx={{ maxWidth: 600, mx: 'auto', borderRadius: 2, mb: 2 }}
                />
              </Box>
              <Typography color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>
                Cuidarte: así nos definimos…
                Concebimos los cuidados como un verdadero arte, en el sentido de saber trasmitir toda la empatía y entrega a quienes lo requieren.
                Somos un equipo multidisciplinario dedicados a brindar cuidados profesionales con más de 20 años de experiencia y formación en cuidados.
              </Typography>
            </Stack>
          </Box>
  );
}