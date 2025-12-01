"use client";
import {
  Box,
  Typography,
  CardMedia,
  Stack,
} from '@mui/material';
import {MotionTypography} from './MotionTypography';
export default function ComponenteVision() {
 
  return (
      <Box textAlign="center" mb={{ xs: 4, md: 6 }} px={{ xs: 2, md: 0 }}>
            <MotionTypography
              variant="h4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ color: 'primary.dark', scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200 }}
              gutterBottom
              sx={{ cursor: 'pointer' }}
            >
              Nuestra Visión
            </MotionTypography>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={4}
              alignItems="center"
              justifyContent="center"
            >
              <Typography color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>
                Brindar tranquilidad, tanto a la familia como a la persona que requiere cuidados, es fundamental, por lo que nuestra tarea debe ser realizada por profesionales comprometidos y experientes, quienes mediante la empatía y la practicidad podrán brindar soluciones a quienes estén afrontando un quebranto de salud.
              </Typography>
              <CardMedia
                component="img"
                image="/fondo-cuidarte.png"
                alt="Imagen representando la visión"
                sx={{ maxWidth: 600, mx: 'auto', borderRadius: 2, mb: 2 }}
              />
            </Stack>
          </Box>
  );
}