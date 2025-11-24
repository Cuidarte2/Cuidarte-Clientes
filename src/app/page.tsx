'use client'
import {
  Container,
  Box,
  Typography,
  Button,
  TextField,
  CardMedia,
  Stack,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import RevealOnScroll from '@/app/components/RevealOnScroll'
import { MotionTypography } from './components/MotionTypography';
import useClientes from './hook/useClientes';
import { Cliente } from './types/cliente';
import useFondoPortada from './hook/useFondoPortada';
import { useEffect, useState } from 'react';
import { ServicioContratado } from './types/servicioContratado';
import Image from 'next/image';
export default function HomePage() {
  const { addCliente } = useClientes();
  const { getFondo } = useFondoPortada();
  const [urlFondo, setUrlFondo] = useState<string | null>(null);
  const obtenerFondo = async () => {
    const fondo = await getFondo();
    setUrlFondo(fondo ?? null);
  };
  useEffect(() => {
    obtenerFondo();
  }, []);

  type FormErrorsMapped = {
    [K in keyof Partial<Cliente>]: string | null;
  };

  type FormErrors = {
    id?: string | null;
    nombre?: string | null;
    apellido?: string | null;
    email?: string | null;
    fechaNacimiento?: string | null;
    direccion?: string | null;
    telefono?: string | null;
    celular?: string | null;
    ci?: string | null;
    responsablePago?: string | null;
    formaPago?: string | null;
    observaciones?: string | null;
    servicios?: (string | null)[];
  };



  const [formData, setFormData] = useState<Partial<Cliente>>({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    celular: '',
    direccion: '',
    ci: '',
    responsablePago: '',
    formaPago: '',
    observaciones: '',
    fechaNacimiento: undefined,
    servicios: [],
  });

  const [servicios, setServicios] = useState<ServicioContratado[]>([
    { servicio: 'Internación en Sanatorio', horas: 112 },
    { servicio: 'Domicilio por Convalecencia', horas: null },
    { servicio: 'Horas de cuidados', horas: null },
  ]);

  const [errors, setErrors] = useState<FormErrors>({});

  /* ---------- Helpers de validación ---------- */

  const isRequired = (v?: string | null) => (v?.toString().trim() ? null : 'Obligatorio');

  const validateEmail = (v?: string | null) => {
    if (!v) return 'Obligatorio';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Email inválido';
  };

  const validatePhone = (v?: string | null) => {
    if (!v) return 'Obligatorio';
    return /^[+]?[\d\s()-]{6,}$/.test(v) ? null : 'Teléfono inválido';
  };

  const validateDate = (v?: string | Date | null) => {
    if (!v) return null;
    const d = typeof v === 'string' ? new Date(v) : v;
    return isNaN(d?.getTime?.()) ? 'Fecha inválida' : null;
  };

  const validateServicioHoras = (h: number | null) => {
    if (h == null) return 'Especificar horas';
    if (!Number.isInteger(h)) return 'Debe ser entero';
    if (h < 0) return 'No puede ser negativo';
    return null;
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === 'telefono' || name === 'celular') {
      const sanitized = value.replace(/[^+\d\s()-]/g, '');
      setFormData((prev) => ({ ...prev, [name]: sanitized }));
      setErrors((prev) => ({ ...prev, [name]: validatePhone(sanitized) }));
      return;
    }

    if (name === 'fechaNacimiento') {
      const dateValue = value ? new Date(value) : undefined;
      setFormData((prev) => ({ ...prev, [name]: dateValue }));
      setErrors((prev) => ({ ...prev, fechaNacimiento: validateDate(dateValue) }));
      return;
    }

    if (name === 'tipoPlanId') {
      const parsed = parseInt(value || '0', 10);
      setFormData((prev) => ({ ...prev, [name]: Number.isNaN(parsed) ? undefined : parsed }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'email') setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
    if (name === 'nombre') setErrors((prev) => ({ ...prev, nombre: isRequired(value) }));
    if (name === 'apellido') setErrors((prev) => ({ ...prev, apellido: isRequired(value) }));
    if (name === 'ci') setErrors((prev) => ({ ...prev, ci: isRequired(value) }));
  };

  const handleServicioChange = (index: number, field: keyof ServicioContratado, value: string) => {
    setServicios((prev) => {
      const copy = [...prev];
      const current = { ...copy[index] };

      if (field === 'horas') {
        const trimmed = value.trim();
        current.horas = trimmed === '' ? null : Math.trunc(Number(trimmed));
      } else {
        if (field === 'servicio') {
          current.servicio = value;
        }
      }

      copy[index] = current;

      setErrors((prevErr) => {
        const svcArr = prevErr.servicios ? [...prevErr.servicios] : Array(copy.length).fill(null);
        svcArr[index] = validateServicioHoras(current.horas);
        return { ...prevErr, servicios: svcArr };
      });

      return copy;
    });
  };


  const validateAll = () => {
    const newErrors: FormErrors = {};
    newErrors.nombre = isRequired(formData.nombre as string);
    newErrors.apellido = isRequired(formData.apellido as string);
    newErrors.email = validateEmail(formData.email as string);
    newErrors.telefono = validatePhone(formData.telefono as string);
    newErrors.celular = formData.celular ? validatePhone(formData.celular) : null;
    newErrors.ci = isRequired(formData.ci as string);
    newErrors.fechaNacimiento = validateDate(formData.fechaNacimiento as string | Date | undefined | null);

    const svcErrors = servicios.map((s) => validateServicioHoras(s.horas));
    newErrors.servicios = svcErrors;

    setErrors(newErrors);
    const hasErrors =
      Object.values(newErrors).some((v) => {
        if (Array.isArray(v)) return v.some((x) => x !== null);
        return v !== null;
      });

    return !hasErrors;
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;

    const nuevoCliente: Cliente = {
      id: 0,
      nombre: (formData.nombre as string) ?? '',
      apellido: (formData.apellido as string) ?? '',
      email: (formData.email as string) ?? '',
      direccion: (formData.direccion as string) ?? '',
      telefono: (formData.telefono as string) ?? '',
      celular: (formData.celular as string) ?? '',
      ci: (formData.ci as string) ?? '',
      fechaNacimiento: formData.fechaNacimiento ? new Date(formData.fechaNacimiento) : null,
      responsablePago: (formData.responsablePago as string) ?? '',
      formaPago: (formData.formaPago as string) ?? '',
      observaciones: (formData.observaciones as string) ?? '',
      servicios: servicios.map(s => ({ servicio: s.servicio, horas: s.horas ?? 0 } as ServicioContratado)),
    };

    try {
      await addCliente(nuevoCliente);
      window.dispatchEvent(new Event('auth-change'));
      // reset minimal
      setFormData({
        nombre: '',
        apellido: '',
        email: '',
        telefono: '',
        celular: '',
        direccion: '',
        ci: '',
        responsablePago: '',
        formaPago: '',
        observaciones: '',
        fechaNacimiento: undefined,
      });
      setServicios([]);
      setErrors({});
    } catch (err) {
      // muestra un error general
      setErrors((prev) => ({ ...prev, email: 'Error enviando formulario' }));
    }
  };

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

          <Stack />

          {/* Visión */}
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
          {/* Filosofia */}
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
              <Typography paragraph color="text.secondary" sx={{ lineHeight: 1.8 }}>
                Nos sentimos comprometidos con jerarquizar los cuidados de nuestra comunidad, brindando el máximo profesionalismo. Contamos con personal altamente calificado, vocación de servicio, supervisión permanente y un equipo dedicado a atender todas las inquietudes que surjan ante situaciones de salud que generan incertidumbre.
              </Typography>

              <Typography paragraph color="text.secondary" sx={{ lineHeight: 1.8 }}>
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

          {/* Instagram */}
          <div
            className="elfsight-app-c59f9ef4-7e7a-456c-aede-386b4a062036"
            data-elfsight-app-lazy
          ></div>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              maxWidth: '70%',
              mx: 'auto',
              mb: 6,
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              px: 2,
            }}
          >
            <Typography variant="h5" textAlign="center">
              Registrate para recibir más información
            </Typography>

            <TextField
              label="Cédula"
              name="ci"
              value={formData.ci ?? ''}
              onChange={handleChange}
              required
              error={!!errors.ci}
              helperText={errors.ci ?? ''}
            />

            <TextField
              label="Nombre"
              name="nombre"
              value={formData.nombre ?? ''}
              onChange={handleChange}
              required
              error={!!errors.nombre}
              helperText={errors.nombre ?? ''}
            />

            <TextField
              label="Apellido"
              name="apellido"
              value={formData.apellido ?? ''}
              onChange={handleChange}
              required
              error={!!errors.apellido}
              helperText={errors.apellido ?? ''}
            />

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Fecha de Nacimiento"
                value={formData.fechaNacimiento ? dayjs(formData.fechaNacimiento) : null}
                onChange={(newValue: Dayjs | null) =>
                  setFormData((prev) => ({ ...prev, fechaNacimiento: newValue ? newValue.toDate() : null }))
                }
                slotProps={{ textField: { helperText: errors.fechaNacimiento ?? '', error: !!errors.fechaNacimiento } }}
              />
            </LocalizationProvider>

            <TextField
              label="Dirección"
              name="direccion"
              value={formData.direccion ?? ''}
              onChange={handleChange}
              error={!!errors.direccion}
              helperText={errors.direccion ?? ''}
            />

            <TextField
              label="Email"
              name="email"
              value={formData.email ?? ''}
              onChange={handleChange}
              type="email"
              required
              error={!!errors.email}
              helperText={errors.email ?? ''}
            />

            <TextField
              label="Teléfono"
              name="telefono"
              value={formData.telefono ?? ''}
              onChange={handleChange}
              required
              error={!!errors.telefono}
              helperText={errors.telefono ?? 'Permite "+" y dígitos'}
            />

            <TextField
              label="Celular"
              name="celular"
              value={formData.celular ?? ''}
              onChange={handleChange}
              required
              error={!!errors.celular}
              helperText={errors.celular ?? ''}
            />

            <TextField
              label="Responsable de Pago"
              name="responsablePago"
              value={formData.responsablePago ?? ''}
              onChange={handleChange}
              required
            />

            <TextField label="Forma de Pago" name="formaPago" value={formData.formaPago ?? ''} onChange={handleChange} required />

            <TextField
              label="Observaciones"
              name="observaciones"
              value={formData.observaciones ?? ''}
              onChange={handleChange}
              required
              multiline
            />

            <Typography variant="h6" sx={{ mt: 3 }}>
              Servicios Contratados
            </Typography>

            {servicios.map((s, index) => (
              <Box key={index} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                  label="Servicio"
                  value={s.servicio ?? ''}
                  onChange={(e) => handleServicioChange(index, 'servicio', e.target.value)}
                  fullWidth
                />
                <TextField
                  label="Horas contratadas"
                  value={s.horas ?? ''}
                  onChange={(e) => handleServicioChange(index, 'horas', e.target.value)}
                  sx={{ width: 120 }}
                  inputProps={{ inputMode: 'numeric', pattern: '\\d*', min: 0 }}
                  error={!!(errors.servicios && errors.servicios[index])}
                  helperText={errors.servicios ? errors.servicios[index] ?? '' : ''}
                />
              </Box>
            ))}

            <Button type="submit" variant="contained" sx={{ mt: 2 }}>
              Enviar
            </Button>
          </Box>



          {/* CTA */}
          <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
            <MotionTypography
              variant="h5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, color: 'secondary.main' }}
              transition={{ duration: 0.6 }}
              gutterBottom
              sx={{ cursor: 'pointer' }}
            >
              ¿Quieres saber más? Ponte en contacto ahora
            </MotionTypography>
            <Button
              component="a"
              href="https://wa.me/59891234567?text=¡Hola%20quiero%20más%20info!"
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
