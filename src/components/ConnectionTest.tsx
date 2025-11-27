import React, { useEffect, useState } from 'react';
import { supabase } from '../config/supabase';
import { Box, Typography, Alert, CircularProgress } from '@mui/material';

const ConnectionTest = () => {
  const [status, setStatus] = useState<{
    auth: boolean;
    patients: boolean;
    appointments: boolean;
    authError?: string;
    patientsError?: string;
    appointmentsError?: string;
    loading: boolean;
  }>({
    auth: false,
    patients: false,
    appointments: false,
    loading: true
  });

  useEffect(() => {
    const testConnection = async () => {
      try {
        // Probar URL de Supabase
        console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
        
        // Probar autenticación
        const { data: authData, error: authError } = await supabase.auth.getSession();
        if (authError) {
          setStatus(prev => ({ 
            ...prev, 
            authError: `Error de autenticación: ${authError.message}`,
            loading: false
          }));
          return;
        }
        setStatus(prev => ({ ...prev, auth: true }));

        // Probar tabla de pacientes
        const { count, error: countError } = await supabase
          .from('Pacientes_Clinica')
          .select('*', { count: 'exact', head: true });
        if (countError) {
          setStatus(prev => ({ 
            ...prev, 
            patientsError: `Error en tabla Pacientes_Clinica: ${countError.message}`,
            loading: false
          }));
          return;
        }
        setStatus(prev => ({ ...prev, patients: true }));

        // Probar tabla de citas
        const { data: appointmentsData, error: appointmentsError } = await supabase
          .from('citas_clinicas')
          .select('count')
          .limit(1);
        if (appointmentsError) {
          setStatus(prev => ({ 
            ...prev, 
            appointmentsError: `Error en tabla Citas_clinicas: ${appointmentsError.message}`,
            loading: false
          }));
          return;
        }
        setStatus(prev => ({ 
          ...prev, 
          appointments: true,
          loading: false
        }));

      } catch (error) {
        console.error('Error completo:', error);
        setStatus(prev => ({ 
          ...prev, 
          authError: error instanceof Error ? error.message : 'Error desconocido',
          loading: false
        }));
      }
    };

    testConnection();
  }, []);

  if (status.loading) {
    return (
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Estado de la Conexión
      </Typography>
      
      <Alert 
        severity={status.authError ? "error" : status.auth ? "success" : "info"} 
        sx={{ mb: 1 }}
      >
        Autenticación: {status.authError || (status.auth ? "Conectado" : "Verificando...")}
      </Alert>

      <Alert 
        severity={status.patientsError ? "error" : status.patients ? "success" : "info"} 
        sx={{ mb: 1 }}
      >
        Tabla Pacientes: {status.patientsError || (status.patients ? "Conectado" : "Verificando...")}
      </Alert>

      <Alert 
        severity={status.appointmentsError ? "error" : status.appointments ? "success" : "info"} 
        sx={{ mb: 1 }}
      >
        Tabla Citas: {status.appointmentsError || (status.appointments ? "Conectado" : "Verificando...")}
      </Alert>

      <Typography variant="caption" display="block" sx={{ mt: 2, color: 'text.secondary' }}>
        URL de Supabase: {import.meta.env.VITE_SUPABASE_URL || 'No configurada'}
      </Typography>
    </Box>
  );
};

export default ConnectionTest; 