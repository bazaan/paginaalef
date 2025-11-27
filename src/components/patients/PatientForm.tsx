import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  Grid,
  InputAdornment,
} from '@mui/material';
import { usePatients, Patient } from '../../context/PatientContext';
import LinkIcon from '@mui/icons-material/Link';

interface PatientFormProps {
  patient: Patient | null;
  onClose: () => void;
}

export const PatientForm: React.FC<PatientFormProps> = ({
  patient,
  onClose,
}) => {
  const { addPatient, updatePatient } = usePatients();
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    fecha_nacimiento: '',
    telefono: '',
    email: '',
    direccion: '',
    historial_medico: '',
    google_docs_link: '',
  });

  useEffect(() => {
    if (patient) {
      setFormData({
        nombre: patient.nombre,
        apellido: patient.apellido,
        fecha_nacimiento: patient.fecha_nacimiento,
        telefono: patient.telefono,
        email: patient.email,
        direccion: patient.direccion,
        historial_medico: patient.historial_medico,
        google_docs_link: patient.google_docs_link || '',
      });
    }
  }, [patient]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (patient) {
        await updatePatient(patient.id, formData);
      } else {
        await addPatient(formData);
      }
      onClose();
    } catch (error) {
      console.error('Error al guardar el paciente:', error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Nombre"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            required
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Apellido"
            value={formData.apellido}
            onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
            required
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            type="date"
            label="Fecha de Nacimiento"
            value={formData.fecha_nacimiento}
            onChange={(e) => setFormData({ ...formData, fecha_nacimiento: e.target.value })}
            InputLabelProps={{ shrink: true }}
            required
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Teléfono"
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            type="email"
            label="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Dirección"
            value={formData.direccion}
            onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
            multiline
            rows={2}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Historial Médico"
            value={formData.historial_medico}
            onChange={(e) => setFormData({ ...formData, historial_medico: e.target.value })}
            multiline
            rows={4}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Link de Google Docs"
            value={formData.google_docs_link}
            onChange={(e) => setFormData({ ...formData, google_docs_link: e.target.value })}
            placeholder="https://docs.google.com/document/d/..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LinkIcon color="primary" />
                </InputAdornment>
              ),
            }}
            helperText="Ingrese el enlace al documento de Google Docs con la información del paciente"
          />
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 2 }}>
            <Button onClick={onClose}>Cancelar</Button>
            <Button type="submit" variant="contained">
              {patient ? 'Guardar Cambios' : 'Crear Paciente'}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}; 