'use client'
import {
  Container,
  Box,
  Typography,
  Button,
  TextField,
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import Link from 'next/link';
import RevealOnScroll from '@/app/components/RevealOnScroll'
import { MotionTypography } from './components/MotionTypography';
import useClientes from './hook/useClientes';
import { Cliente } from './types/cliente';
import useFondoPortada from './hook/useFondoPortada';
import { useEffect, useState } from 'react';
import { ServicioContratado } from './types/servicioContratado';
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
  // ahora es un array de errores por fila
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
    // regex simple y práctica
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : 'Email inválido';
  };

  const validatePhone = (v?: string | null) => {
    if (!v) return 'Obligatorio';
    // permite + al inicio y luego dígitos, o solo dígitos
    return /^[+]?[\d\s()-]{6,}$/.test(v) ? null : 'Teléfono inválido';
  };

  const validateDate = (v?: string | Date | null) => {
    if (!v) return null; // opcional — si lo querés obligatorio usar isRequired
    const d = typeof v === 'string' ? new Date(v) : v;
    return isNaN(d?.getTime?.()) ? 'Fecha inválida' : null;
  };

  const validateServicioHoras = (h: number | null) => {
    if (h == null) return 'Especificar horas';
    if (!Number.isInteger(h)) return 'Debe ser entero';
    if (h < 0) return 'No puede ser negativo';
    return null;
  };

  /* ---------- Manejadores ---------- */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // sanitizar teléfonos: permitir + y dígitos, espacios y paréntesis, guiones
    if (name === 'telefono' || name === 'celular') {
      // Reemplaza cualquier caracter no permitido
      const sanitized = value.replace(/[^+\d\s()-]/g, '');
      setFormData((prev) => ({ ...prev, [name]: sanitized }));
      // validar en el cambio
      setErrors((prev) => ({ ...prev, [name]: validatePhone(sanitized) }));
      return;
    }

    // para fecha si te viene como input type="date", lo guardamos como Date
    if (name === 'fechaNacimiento') {
      const dateValue = value ? new Date(value) : undefined;
      setFormData((prev) => ({ ...prev, [name]: dateValue }));
      setErrors((prev) => ({ ...prev, fechaNacimiento: validateDate(dateValue) }));
      return;
    }

    // tipoPlanId si lo manejás
    if (name === 'tipoPlanId') {
      const parsed = parseInt(value || '0', 10);
      setFormData((prev) => ({ ...prev, [name]: Number.isNaN(parsed) ? undefined : parsed }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    // validación básica por campo (puedes extender)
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
        // permitir vacío -> null; si tiene contenido parsear a entero
        const trimmed = value.trim();
        current.horas = trimmed === '' ? null : Math.trunc(Number(trimmed));
      } else {
        if (field === 'servicio') {
          current.servicio = value;
        }
      }

      copy[index] = current;

      // validar inmediatamente la fila
  setErrors((prevErr) => {
  const svcArr = prevErr.servicios ? [...prevErr.servicios] : Array(copy.length).fill(null);
  svcArr[index] = validateServicioHoras(current.horas);
  return { ...prevErr, servicios: svcArr };
});

      return copy;
    });
  };

  /* ---------- Validación completa antes de enviar ---------- */

  const validateAll = () => {
    const newErrors: FormErrors = {};
    newErrors.nombre = isRequired(formData.nombre as string);
    newErrors.apellido = isRequired(formData.apellido as string);
    newErrors.email = validateEmail(formData.email as string);
    newErrors.telefono = validatePhone(formData.telefono as string);
    // celular opcional: si se completa, validar formato
    newErrors.celular = formData.celular ? validatePhone(formData.celular) : null;
    newErrors.ci = isRequired(formData.ci as string);
    newErrors.fechaNacimiento = validateDate(formData.fechaNacimiento as string | Date | undefined | null);

    // servicios
    const svcErrors = servicios.map((s) => validateServicioHoras(s.horas));
    newErrors.servicios = svcErrors;

    setErrors(newErrors);
    // si algún error es no-null, falla
    const hasErrors =
      Object.values(newErrors).some((v) => {
        if (Array.isArray(v)) return v.some((x) => x !== null);
        return v !== null;
      });

    return !hasErrors;
  };

  /* ---------- Envío ---------- */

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
            <Typography color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>
              Cuidarte: así nos definimos…
              Concebimos los cuidados como un verdadero arte, en el sentido de saber trasmitir toda la empatía y entrega a quienes lo requieren. Somos un equipo multidisciplinario dedicados a brindar cuidados profesionales
            </Typography>
          </Box>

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
            <Typography color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>
              Brindar tranquilidad, tanto a la familia como a la persona que requiere cuidados es fundamental, por lo que nuestra tarea debe ser realizada por profesionales comprometidos y experiencia, quienes mediante la empatía y la practicidad podrán brindar soluciones a quienes estén afrontando un quebranto de salud.
            </Typography>
          </Box>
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

      {/* Footer */}
      <Box component="footer" bgcolor="grey.100" py={{ xs: 4, sm: 6 }}>
        <Container maxWidth="lg" sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © Cuidarte 2024.
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            098500411 – comercialcuidarte2@gmail.com
          </Typography>
          <Box sx={{ display: 'inline-flex', gap: 4, mt: 1 }}>
            <Link href="https://www.instagram.com/cuidarte.sh/" target="_blank" rel="noopener">
              <Box
                component="span"
                sx={{
                  color: 'text.secondary',
                  transition: 'color 0.3s, transform 0.3s',
                  '&:hover': {
                    color: 'primary.main',
                    transform: 'rotate(20deg) scale(1.2)'
                  },
                  display: 'inline-flex'
                }}
              >
                <InstagramIcon fontSize="large" />
              </Box>
            </Link>
            <Link href="https://www.facebook.com/..." target="_blank" rel="noopener">
              <Box
                component="span"
                sx={{
                  color: 'text.secondary',
                  transition: 'color 0.3s, transform 0.3s',
                  '&:hover': {
                    color: 'primary.main',
                    transform: 'rotate(-20deg) scale(1.2)'
                  },
                  display: 'inline-flex'
                }}
              >
                <FacebookIcon fontSize="large" />
              </Box>
            </Link>
          </Box>
        </Container>
      </Box>
    </>
  )
};
