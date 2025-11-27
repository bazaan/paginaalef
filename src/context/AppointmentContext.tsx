import React, { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

export interface Appointment {
  id: string;
  "Nombre(s)": string;
  Apellidos: string;
  DNI: string;
  Correo: string;
  "Tratamiento de Interés": string;
  dia_cita: string;
  inicio_cita: string;
  fin_cita: string | null;
  historial: string | null;
  keyprimary: string;
  recordatorio_enviado: boolean;
  created_at?: string;
}

interface AppointmentContextType {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
  addAppointment: (appointment: Omit<Appointment, 'id' | 'created_at'>) => Promise<void>;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  getAppointmentById: (id: string) => Promise<Appointment | null>;
  getAppointmentsByDate: (date: string) => Promise<Appointment[]>;
  getAppointmentsByPatient: (dni: string) => Promise<Appointment[]>;
  refreshAppointments: () => Promise<void>;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const AppointmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Funciones mock que no hacen nada para evitar errores
  const addAppointment = async (appointment: Omit<Appointment, 'id' | 'created_at'>) => {
    toast.success('Funcionalidad de citas deshabilitada - Usa la imagen del calendario');
  };

  const updateAppointment = async (id: string, appointment: Partial<Appointment>) => {
    toast.success('Funcionalidad de citas deshabilitada - Usa la imagen del calendario');
  };

  const deleteAppointment = async (id: string) => {
    toast.success('Funcionalidad de citas deshabilitada - Usa la imagen del calendario');
  };

  const getAppointmentById = async (id: string): Promise<Appointment | null> => {
    return null;
  };

  const getAppointmentsByDate = async (date: string): Promise<Appointment[]> => {
    return [];
  };

  const getAppointmentsByPatient = async (dni: string): Promise<Appointment[]> => {
    return [];
  };

  const refreshAppointments = async () => {
    // No hacer nada
  };

  const value = {
    appointments,
    loading,
    error,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentById,
    getAppointmentsByDate,
    getAppointmentsByPatient,
    refreshAppointments,
  };

  return (
    <AppointmentContext.Provider value={value}>
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointments = () => {
  const context = useContext(AppointmentContext);
  if (context === undefined) {
    throw new Error('useAppointments debe ser usado dentro de un AppointmentProvider');
  }
  return context;
}; 