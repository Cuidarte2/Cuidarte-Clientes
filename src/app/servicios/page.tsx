'use client'
import RevealOnScroll from '@/app/components/RevealOnScroll'
import {
  Box,
  Container,
  Divider,
  List,
  ListItem,
  Typography,
} from '@mui/material'
import { MotionTypography } from '../components/MotionTypography'
import Image from 'next/image'
import theme from '../ui/theme'
export default function HomePage() {

  return (
    <>
      {/* Contenido */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 8 } }}>
        <RevealOnScroll>
          <Box textAlign="center" mb={{ xs: 4, md: 6 }} px={{ xs: 2, md: 0 }}>
            <MotionTypography
              variant="h4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ color: theme.palette.primary.dark, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 200 }}
              gutterBottom
              sx={{ cursor: 'pointer' }}
            >
              ¿Qué tipo de servicios puedo contratar?
            </MotionTypography>
            <Box sx={{ maxWidth: 800, mx: 'auto', mb: 6, px: 2 }}>
              <Typography variant="h6" gutterBottom>
                Puedo contratar:
              </Typography>

              <List sx={{ listStyleType: 'disc', pl: 2 }}>
                <ListItem sx={{ display: 'list-item' }}>
                  <Typography>
                    <strong>Cuidados en Sanatorio u Hospital:</strong> lo cuidamos y brindamos apoyo en la institución donde esté internado, según el plan contratado.
                  </Typography>
                </ListItem>
                <ListItem sx={{ display: 'list-item' }}>
                  <Typography>
                    <strong>Cuidados por Convalecencia:</strong> servicio espejo en domicilio posterior a internación, equivalente a los días internados.
                  </Typography>
                </ListItem>
                <ListItem sx={{ display: 'list-item' }}>
                  <Typography>
                    <strong>Servicio en Domicilio Personalizado:</strong> horas adicionales desde 3h a costo preferencial. Se pueden reservar horas no utilizadas.
                  </Typography>
                </ListItem>
                <ListItem sx={{ display: 'list-item' }}>
                  <Typography>
                    <strong>Contención Virtual y Telecuidado:</strong> plan adaptado para mitigar la soledad y prevenir institucionalización.
                  </Typography>
                </ListItem>
                <ListItem sx={{ display: 'list-item' }}>
                  <Typography>
                    <strong>Enfermería Domiciliaria:</strong> procedimientos con indicación médica. Precios bonificados para afiliados.
                  </Typography>
                </ListItem>
              </List>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Promociones Especiales
              </Typography>
              <Box sx={{ px: 2, py: 4 }}>
                <Typography variant="h5" gutterBottom>
                  Promoción especial para Jubilados y Pensionistas
                </Typography>

                <Box sx={{ width: "100%", mx: "auto", mt: 2 }}>
                  <Image
                    src="/imgJyP.png"
                    alt="Promoción Jubilados"
                    width={1200}
                    height={800}
                    style={{ width: "100%", height: "auto", borderRadius: 8 }}
                    priority
                  />
                </Box>
              </Box>
              <Box sx={{ px: 2, py: 4 }}>
                <Typography variant="h5" gutterBottom>
                  Planes preventivos para trabajadores activos a bajo costo.
                </Typography>

                <Box sx={{ width: "100%", mx: "auto", mt: 2 }}>
                  <Image
                    src="/imgTA.png"
                    alt="Promoción Trabajadores Activos"
                    width={1200}
                    height={800}
                    style={{ width: "100%", height: "auto", borderRadius: 8 }}
                    priority
                  />
                </Box>
              </Box>
              <Box sx={{ px: 2, py: 4 }}>
                <Typography variant="h5" gutterBottom>
                  Planes con bonificación del 50% sin límite de tiempo.
                </Typography>

                <Box sx={{ width: "100%", mx: "auto", mt: 2 }}>
                  <Image
                    src="/img50.png"
                    alt="Promoción 50% de bonificación"
                    width={1200}
                    height={800}
                    style={{ width: "100%", height: "auto", borderRadius: 8 }}
                    priority
                  />
                </Box>
              </Box>


              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                ¿Cómo adquiero los derechos?
              </Typography>
              <Typography sx={{ lineHeight: 1.8 }}>
                Los afiliados nuevos adquieren derechos gradualmente. A quienes vienen de otros servicios se les reconoce la antigüedad. Existen planes limitados y sin límite de días (365 días de cobertura). Se puede contratar servicio individual o plan familiar.
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Valor de la mensualidad
              </Typography>
              <Typography sx={{ lineHeight: 1.8 }}>
                Varía según edad, horas contratadas y tipo de plan (limitado o sin límite de días).
              </Typography>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Convenios Vigentes
              </Typography>
              <List
                sx={{
                  pl: 2,
                  columns: { xs: 1, sm: 2 }, // 1 columna en mobile, 2 en desktop
                }}
              >
                {[
                  'As. Jubilados y Pensionistas de La Paz',
                  'As. Jubilados de Coca Cola',
                  'AFJU',
                  'ATSS',
                  'AFUTU',
                  'CAJA DE AUXILIO DE LA INDUSTRIA QUIMICA',
                  'CO.JU.SA.PRI',
                  'FUCVAM',
                  'INTENDENCIA MONTEVIDEO (TARJETA DORADA Y CREDENCIAL VERDE)',
                  'ONAJPU',
                  'SUINAU',
                ].map((item, i) => (
                  <ListItem key={i} sx={{ display: 'list-item' }}>
                    {item}
                  </ListItem>
                ))}
              </List>

              <Box sx={{ width: "100%", mx: "auto", mt: 2 }}>
                <Image
                  src="/imgConvenios.png"
                  alt="Promoción Convenios"
                  width={1200}
                  height={800}
                  style={{ width: "100%", height: "auto", borderRadius: 8 }}
                  priority
                />
              </Box>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom>
                Evaluación de Calidad
              </Typography>
              <Typography sx={{ lineHeight: 1.8 }}>
                Contamos con supervisión permanente. Las observaciones y críticas constructivas son bien recibidas. Luego de cada servicio, nos comunicamos con el socio a los 10 días para conocer su opinión. Atención telefónica disponible todos los días del año.
              </Typography>
            </Box>
          </Box>
        </RevealOnScroll>
      </Container>
    </>
  )
};
