"use client";
import {
  Box,
  Typography,
  TextField,
  Button
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import useClientes from '../hook/useClientes';
import { ServicioContratado } from '../types/servicioContratado';
import { Cliente } from '../types/cliente';
import { useState } from 'react';
export default function ComponenteFormulario() {
  const { addCliente } = useClientes();

  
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
        setErrors((prev) => ({ ...prev, email: 'Error enviando formulario' }));
      }
    };
  
  return (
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
  );
}