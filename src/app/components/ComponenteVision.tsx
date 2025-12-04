"use client";
import {
  Box,
  Typography,
  CardMedia,
  Stack,
} from '@mui/material';
import {MotionTypography} from './MotionTypography';
import theme from '../ui/theme';
export default function ComponenteVision() {
 
  return (
      <Box mb={{ xs: 4, md: 6 }} px={{ xs: 2, md: 0 }}>
            <MotionTypography
              variant="h4"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ color: theme.palette.primary.dark, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200 }}
              gutterBottom
              sx={{ cursor: 'pointer' }}
            >
              Nuestra Visión
            </MotionTypography>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={4}
            
            >
              <Typography color="text.secondary" textAlign="left" sx={{ mx: 'auto', lineHeight: 1.6 }}>
                Brindar tranquilidad, tanto a la familia como a la persona que requiere cuidados, es fundamental, por lo que nuestra tarea debe ser realizada por profesionales comprometidos y experientes, quienes mediante la empatía y la practicidad podrán brindar soluciones a quienes estén afrontando un quebranto de salud.
              </Typography>
            </Stack>
          </Box>
  );
}