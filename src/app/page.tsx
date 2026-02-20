'use client'
import {
  Container,
  Box,
  Button,
  Stack,
} from '@mui/material'

import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import RevealOnScroll from '@/app/components/RevealOnScroll'
import { MotionTypography } from './components/MotionTypography';
import ComponenteMision from './components/ComponenteMison';
import useFondoPortada from './hook/useFondoPortada';
import { useEffect, useState } from 'react';
import ComponenteVision from './components/ComponenteVision';
import ComponenteFilosofia from './components/ComponenteFilosofia';
import ComponenteFormulario from './components/ComponenteFormulario';
import theme from './ui/theme';
export default function HomePage() {
  const { getFondo } = useFondoPortada();
  const [urlFondo, setUrlFondo] = useState<string | null>(null);

  const obtenerFondo = async () => {
    const fondo = await getFondo();
    setUrlFondo(fondo ?? null);
  };

  useEffect(() => {
    obtenerFondo();
  }, []);


  return (
    <>
      {/* Hero */}
      <script src="https://elfsightcdn.com/platform.js" async></script>
      <Box
        component="section"
        sx={{
          position: 'relative',
          width: '100%',
          height: { xs: '50vh', sm: '60vh' },
          backgroundImage: urlFondo ? `url(${urlFondo})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          '::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            bgcolor: 'rgba(0, 0, 0, 0.4)',
          },
        }}
      >

        <MotionTypography
          variant="h1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02, textShadow: '0px 4px 8px rgba(0,0,0,0.8)' }}
          sx={{
            position: 'relative',
            zIndex: 1,
            color: 'common.white',
            fontWeight: 300,
            fontSize: { xs: '2rem', sm: '3rem', md: '4rem' },
            textAlign: 'center',
            cursor: 'default'
          }}
        >
          Cuidarte te atiende<br />los 365 días del año
        </MotionTypography>
      </Box>

      {/* Contenido */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 8 } }}>
        <RevealOnScroll>
          {/* Misión */}
          <ComponenteMision />

          <Stack />

          {/* Visión */}
          <ComponenteVision />
          {/* Filosofia */}
          <ComponenteFilosofia />
          {/* Instagram */}
          <div
            className="elfsight-app-c59f9ef4-7e7a-456c-aede-386b4a062036"
            data-elfsight-app-lazy
          ></div>
          <ComponenteFormulario />



          {/* CTA */}
          <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
            <MotionTypography
              variant="h5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, color: theme.palette.secondary.main }}
              transition={{ duration: 0.6 }}
              gutterBottom
              sx={{ cursor: 'pointer' }}
            >
              ¿Quieres saber más? Ponte en contacto ahora
            </MotionTypography>
            <Button
              component="a"
              href="https://wa.me/59898500411?text=¡Hola%20quiero%20más%20info!"
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              startIcon={<WhatsAppIcon />}
              sx={{
                mt: 2,
                bgcolor: '#25D366',
                px: { xs: 3, sm: 4 },
                py: { xs: 1, sm: 1.5 },
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'scale(1.08)',
                  boxShadow: theme => theme.shadows[8],
                  bgcolor: '#1ebe5b'
                }
              }}
            >
              Chateá con nosotros
            </Button>
          </Box>
        </RevealOnScroll>
      </Container>

    </>
  )
};
