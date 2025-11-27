import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Grid,
  Typography,
  Divider,
  Paper,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  alpha,
  CircularProgress,
  Alert,
  MenuItem,
  Select,
  InputLabel,
  FormControl
} from '@mui/material';
import { Save as SaveIcon, Cancel as CancelIcon } from '@mui/icons-material';
import { useAppointments } from '../../context/AppointmentContext';
import toast from 'react-hot-toast';
import { Appointment } from '../../context/AppointmentContext';
import { tratamientosService } from '../../services/databaseService';

interface AppointmentFormProps {
  appointment?: Appointment | null;
  onClose: () => void;
  onNewPatient?: (formData: any) => void;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  appointment,
  onClose,
  onNewPatient,
}) => {
  const theme = useTheme();
  const { addAppointment, updateAppointment } = useAppointments();
  const [formData, setFormData] = useState<Record<string, string>>({
    'Nombre(s)': '',
    'Apellidos': '',
    'DNI': '',
    'Correo': '',
    'Tratamiento de Interés': '',
    'dia_cita': '',
    'inicio_cita': '',
    'fin_cita': '',
    'duracion': '60'
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [treatmentOptions, setTreatmentOptions] = useState<string[]>([]);
  const [loadingTreatments, setLoadingTreatments] = useState(false);
  const [treatmentsError, setTreatmentsError] = useState<string | null>(null);

  useEffect(() => {
    setLoadingTreatments(true);
    tratamientosService.getAll()
      .then(tratamientos => {
        setTreatmentOptions(tratamientos.map(t => t.Tratamiento));
        setTreatmentsError(null);
      })
      .catch(err => {
        setTreatmentsError('Error al cargar tratamientos');
        setTreatmentOptions([]);
      })
      .finally(() => setLoadingTreatments(false));
  }, []);

  useEffect(() => {
    if (appointment) {
      setFormData({
        'Nombre(s)': appointment['Nombre(s)'] || '',
        'Apellidos': appointment.Apellidos || '',
        'DNI': appointment.DNI || '',
        'Correo': appointment.Correo || '',
        'Tratamiento de Interés': appointment['Tratamiento de Interés'] || '',
        'dia_cita': appointment.dia_cita || '',
        'inicio_cita': appointment.inicio_cita ? appointment.inicio_cita.slice(11, 16) : '',
        'fin_cita': appointment.fin_cita ? appointment.fin_cita.slice(11, 16) : '',
        'duracion': appointment.duracion ? String(appointment.duracion) : '60'
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      const now = new Date().toTimeString().slice(0, 5);
      setFormData({
        'Nombre(s)': '',
        'Apellidos': '',
        'DNI': '',
        'Correo': '',
        'Tratamiento de Interés': '',
        'dia_cita': today,
        'inicio_cita': now,
        'fin_cita': '',
        'duracion': '60'
      });
    }
  }, [appointment]);

  useEffect(() => {
    if (formData.dia_cita && formData.inicio_cita && formData.duracion) {
      const startDate = new Date(`${formData.dia_cita}T${formData.inicio_cita}:00`);
      const durationMinutes = parseInt(formData.duracion, 10) || 60;
      const endDate = new Date(startDate.getTime() + durationMinutes * 60 * 1000);
      const endTime = endDate.toTimeString().slice(0, 5);
      setFormData(prev => ({ ...prev, fin_cita: endTime }));
    }
  }, [formData.dia_cita, formData.inicio_cita, formData.duracion]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Iniciando submit del formulario:', { formData, appointment });

    // Validar campos obligatorios
    if (!formData['Nombre(s)'] || !formData.Apellidos || !formData.DNI || 
        !formData.Correo || !formData['Tratamiento de Interés'] || 
        !formData.dia_cita || !formData.inicio_cita) {
      setError('Por favor complete todos los campos obligatorios');
      return;
    }

    // Validar que la hora de fin sea posterior a la de inicio
    if (formData.fin_cita && formData.inicio_cita > formData.fin_cita) {
      setError('La hora de fin debe ser posterior a la hora de inicio');
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      // Combinar fecha y hora en formato ISO para la base de datos
      const inicio_cita = `${formData.dia_cita}T${formData.inicio_cita}:00`;
      let fin_cita = null;
      if (formData.fin_cita && formData.fin_cita.trim() !== '') {
        fin_cita = `${formData.dia_cita}T${formData.fin_cita}:00`;
      } else {
        // Si no hay fin_cita, igual a inicio_cita + duración
        const startDate = new Date(inicio_cita);
        const durationMinutes = parseInt(formData.duracion, 10) || 60;
        const endDate = new Date(startDate.getTime() + durationMinutes * 60 * 1000);
        fin_cita = endDate.toISOString().slice(0, 19).replace('T', ' ');
      }
      const citaData: any = {
        ...(appointment?.id ? { id: appointment.id } : {}),
        'Nombre(s)': formData['Nombre(s)'],
        'Apellidos': formData.Apellidos,
        'DNI': formData.DNI,
        'Correo': formData.Correo,
        'Tratamiento de Interés': formData['Tratamiento de Interés'],
        'dia_cita': formData.dia_cita,
        'inicio_cita': inicio_cita,
        'fin_cita': fin_cita,
        ...(appointment?.keyprimary
          ? { keyprimary: appointment.keyprimary }
          : { keyprimary: Math.floor(Math.random() * 1000000).toString() }),
        recordatorio_enviado: appointment?.recordatorio_enviado || false,
        historial: formData.historial || null
      };

      console.log('Enviando datos de cita:', citaData);

      if (appointment?.id) {
        console.log('Actualizando cita existente:', appointment.id);
        await updateAppointment(appointment.id, citaData);
      } else {
        console.log('Creando nueva cita');
        await addAppointment(citaData);
      }

      onClose();
    } catch (err) {
      console.error('Error al guardar la cita:', err);
      setError(err instanceof Error ? err.message : 'Error al guardar la cita');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      {/* Botón para crear nuevo paciente */}
      {onNewPatient && (
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="outlined" color="primary" onClick={() => onNewPatient(formData)}>
            Nuevo Paciente
          </Button>
        </Box>
      )}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper elevation={0} sx={{ p: 2, bgcolor: alpha(theme.palette.primary.light, 0.05), borderRadius: 2, mb: 1 }}>
            <Typography variant="subtitle1" fontWeight={600} color="primary" sx={{ mb: 2 }}>
              Información de la Cita y Paciente
            </Typography>
            <Stack spacing={2}>
              <TextField fullWidth label="Nombre(s)" name="Nombre(s)" value={formData["Nombre(s)"] || ''} onChange={handleChange} required />
              <TextField fullWidth label="Apellidos" name="Apellidos" value={formData.Apellidos || ''} onChange={handleChange} required />
              <TextField fullWidth label="DNI" name="DNI" value={formData.DNI || ''} onChange={handleChange} required />
              <TextField fullWidth label="Correo" name="Correo" type="email" value={formData.Correo || ''} onChange={handleChange} required />
              <FormControl fullWidth required>
                <InputLabel id="tratamiento-label">Tratamiento de Interés</InputLabel>
                <Select
                  labelId="tratamiento-label"
                  name="Tratamiento de Interés"
                  value={formData["Tratamiento de Interés"] || ''}
                  label="Tratamiento de Interés"
                  onChange={handleChange}
                  disabled={loadingTreatments}
                >
                  {loadingTreatments && <MenuItem value=""><CircularProgress size={18} /> Cargando...</MenuItem>}
                  {treatmentsError && <MenuItem value=""><span style={{color: 'red'}}>{treatmentsError}</span></MenuItem>}
                  {treatmentOptions.map(opt => (
                    <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper elevation={0} sx={{ p: 2, bgcolor: alpha(theme.palette.info.light, 0.05), borderRadius: 2 }}>
            <Typography variant="subtitle1" fontWeight={600} color="info.main" sx={{ mb: 2 }}>
              Fecha y Hora
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="Día de la cita"
                  name="dia_cita"
                  value={formData.dia_cita || ''}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="time"
                  label="Hora de inicio"
                  name="inicio_cita"
                  value={formData.inicio_cita || ''}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ step: 300 }}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="number"
                  label="Duración (minutos)"
                  name="duracion"
                  value={formData.duracion || '60'}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ min: 1, step: 1 }}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  type="time"
                  label="Hora de fin (calculada)"
                  name="fin_cita"
                  value={formData.fin_cita || ''}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                  inputProps={{ step: 300 }}
                  disabled
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mt: 1 }}>
            <Button 
              onClick={onClose}
              variant="outlined"
              color="inherit"
              startIcon={<CancelIcon />}
              disabled={submitting}
            >
              Cancelar
            </Button>
            <Button 
              type="submit" 
              variant="contained"
              startIcon={submitting ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
              disabled={submitting}
            >
              {submitting ? 'Guardando...' : appointment ? 'Actualizar Cita' : 'Crear Cita'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}; 