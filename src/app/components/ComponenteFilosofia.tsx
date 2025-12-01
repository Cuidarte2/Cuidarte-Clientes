"use client";
import {
  Box,
  Typography,
  CardMedia,
} from '@mui/material';
import {MotionTypography} from './MotionTypography';
export default function ComponenteFilosofia() {
 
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
              Nuestra Filosofía
            </MotionTypography>

            <Box sx={{ maxWidth: 800, mx: 'auto', textAlign: 'left' }}>
              <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Nos sentimos comprometidos con jerarquizar los cuidados de nuestra comunidad, brindando el máximo profesionalismo. Contamos con personal altamente calificado, vocación de servicio, supervisión permanente y un equipo dedicado a atender todas las inquietudes que surjan ante situaciones de salud que generan incertidumbre.
              </Typography>

              <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Concebimos los cuidados como una profesión que debe ser jerarquizada y valorada como tal. En ese sentido, defendemos los pilares del Sistema Nacional Integrado de Cuidados.
              </Typography>

              <Typography paragraph color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Como organización de la sociedad civil, nos comprometemos a generar acciones con la comunidad que contribuyan a resolver los cuidados entre todos/as. El trabajo en red es indispensable para fortalecer estos vínculos.
              </Typography>
              <CardMedia
                component="img"
                image="/fondo-cuidarte.png"
                alt="Imagen representando la visión"
                sx={{ maxWidth: 600, mx: 'auto', borderRadius: 2, mb: 2 }}
              />
              <Typography variant="subtitle1" gutterBottom sx={{ mt: 3 }}>
                ¿Cómo lo hacemos?
              </Typography>
              <Typography paragraph color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Mediante capacitación y formación permanente, desarrollando habilidades personales y promoviendo el autocuidado como rol activo en la recuperación. Educamos al cuidador/a, a la familia y a nuestros socios, pilares fundamentales para lograr la excelencia del servicio.
              </Typography>

              <Typography variant="subtitle1" gutterBottom sx={{ mt: 3 }}>
                Promoción y prevención
              </Typography>
              <Typography paragraph color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Trabajamos con las personas en la promoción de salud y prevención, herramientas fundamentales para el buen vivir. Esta es nuestra forma de contribuir al bienestar, generando vínculos de confianza que transmitan profesionalismo y compromiso.
              </Typography>
            </Box>
          </Box>
  );
}