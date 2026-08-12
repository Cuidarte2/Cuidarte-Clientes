'use client'
import RevealOnScroll from '@/app/components/RevealOnScroll'
import {
    Box,
    Container,
    Stack,
    Typography,
} from '@mui/material'
import { MotionTypography } from '../components/MotionTypography'
import theme from '../ui/theme'
import { OpcionPlan, OpcionTipoPlan, Edad, HorasDeseadas, Modalidad } from '../types/opcionPlan'
import { useState } from 'react'
import ToggleButton from '../components/ToggleButton'
import SelectCustom from '../components/SelectCustom'
export default function FormularioPage() {

    type FormErrors = {
        opcionTipoPlan?: string | null;
        edad?: string | null;
        horasDeseadas?: string | null;
        modalidad?: string | null;
    };

    const [formData, setFormData] = useState<Partial<OpcionPlan>>({
        opcionTipoPlan: OpcionTipoPlan.Individual,
        edad: Edad.Menor65,
        horasDeseadas: HorasDeseadas.ocho,
        modalidad: Modalidad.limitado,
    });

    /* ---------- Helpers de validación ---------- */

    const isRequired = (v?: string | null) => (v ? null : 'Obligatorio');


    const validateAll = () => {
        const newErrors: FormErrors = {};
        newErrors.opcionTipoPlan = isRequired(formData.opcionTipoPlan as OpcionTipoPlan);
        newErrors.edad = isRequired(formData.edad as Edad);
        newErrors.horasDeseadas = isRequired(formData.horasDeseadas as HorasDeseadas);
        newErrors.modalidad = isRequired(formData.modalidad as Modalidad);

        setErrors(newErrors);
        const hasErrors =
            Object.values(newErrors).some((v) => {
                if (Array.isArray(v)) return v.some((x) => x !== null);
                return v !== null;
            });

        return !hasErrors;
    };

    const [errors, setErrors] = useState<FormErrors>({});
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setErrors({ ...errors, [name]: "" });
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateAll()) return;

        const FormularioPlan: OpcionPlan = {
            opcionTipoPlan: (formData.opcionTipoPlan as OpcionTipoPlan) ?? '',
            edad: (formData.edad as Edad) ?? '',
            horasDeseadas: (formData.horasDeseadas as HorasDeseadas) ?? '',
            modalidad: (formData.modalidad as Modalidad) ?? '',
        };

        try {
            await sendOpcionPlan(FormularioPlan);
            window.dispatchEvent(new Event('auth-change'));
            setFormData({
                opcionTipoPlan: formData.opcionTipoPlan as OpcionTipoPlan,
                edad: formData.edad as Edad,
                horasDeseadas: formData.horasDeseadas as HorasDeseadas,
                modalidad: formData.modalidad as Modalidad,
            });
            setErrors({});
        } catch (err) {
            setErrors((prev) => ({ ...prev, email: 'Error enviando formulario' }));
        }
    };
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
                            Simulador de Plan - Cuidarte
                        </MotionTypography>
                        <Typography color="text.secondary" textAlign="left" sx={{ mx: 'auto', lineHeight: 1.6 }}>
                            Servicio de Acompañantes y Cuidados Integrales · Catálogo interactivo
                        </Typography>
                        <Box
                            component="form"
                            onSubmit={handleSubmit}
                            sx={{
                                maxWidth: { xs: '100%', sm: '90%', md: '70%' },
                                mx: 'auto',
                                mb: 6,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 1,
                                px: { xs: 3, sm: 2 },
                            }}
                        >
                            <Typography variant="body1" color="text.secondary" align='left'>
                                Tipo
                            </Typography>
                            <ToggleButton value={OpcionTipoPlan} onChange={(value) => setFormData({ ...formData, opcionTipoPlan: value as OpcionTipoPlan })} />
                            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems="top">
                                <Box >
                                    <SelectCustom value={formData.edad} options={Edad} titulo="Edad" onChange={(value) => setFormData({...formData,edad: value as Edad,})} />
                                    <Typography variant="body1" color="text.secondary" align='left' sx={{ mb: 1 }}>
                                        En familiar, esto se usa como referencia del titular (igual se pide mayores de 65).
                                    </Typography>
                                </Box>
                                <SelectCustom value={formData.horasDeseadas} options={HorasDeseadas} titulo="Horas deseadas"  onChange={(value) => setFormData({...formData,horasDeseadas: value as HorasDeseadas,})} />
                            </Stack>
                             <ToggleButton value={Modalidad} onChange={(value) => setFormData({ ...formData, modalidad: value as Modalidad })} />
                        </Box>
                    </Box>
                </RevealOnScroll>
            </Container>
        </>
    )
};
