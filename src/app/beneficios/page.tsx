'use client'
import RevealOnScroll from '@/app/components/RevealOnScroll'
import {
    Box,
    Container,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
} from '@mui/material'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
export default function HomePage() {

    return (
        <>
            {/* Hero */}
            {/* Contenido */}
            <Container maxWidth="lg" sx={{ py: { xs: 4, sm: 8 } }}>
                <RevealOnScroll>
                    <Box sx={{ maxWidth: 800, mx: 'auto', mb: 6 }}>
                        <Typography variant="h4" gutterBottom>
                            Todos los socios, cualquiera sea el plan de afiliación, cuentan a partir del tercer mes con:
                        </Typography>

                        <List sx={{ pl: 1 }}>
                            {[
                                'Agenda Médica – nos encargamos de agendar, coordinar y recordarle citas con médicos, especialidades o estudios.',
                                'Préstamo de equipos médicos para la rehabilitación.',
                                'Descuentos de entre 5 y 10% en Ortopedia “Tioria”.',
                                'Descuentos en Farmacia Caromar (Montevideo).',
                                'Retiro de medicamentos (3 sin costo en el año).',
                                'Acompañamiento a la consulta médica (3 sin costo en el año).',
                                'Orientación telefónica al alta sobre indicaciones médicas y cuidados.',
                                'Orientación sobre Prevención de Cuidados.',
                                'Contención telefónica cuando lo necesite.',
                                'Servicio de Peluquería (3 sin costo al año ante un quebranto de salud).',
                                'Servicio de Podología (3 sin costo al año ante un quebranto de salud).',
                                'Servicio odontológico con importantes descuentos.',
                                'Servicio de higiene del hogar con costos bonificados para socios.',
                            ].map((text, i) => (
                                <ListItem key={i} sx={{ py: 0.5 }}>
                                    <ListItemIcon sx={{ minWidth: 32 }}>
                                        <CheckCircleOutlineIcon color="primary" fontSize="small" />
                                    </ListItemIcon>
                                    <ListItemText primary={text} />
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                </RevealOnScroll>
            </Container>
        </>
    )
};
