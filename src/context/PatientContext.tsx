import React, { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

export interface Patient {
  id: string;
  "Nombre(s)": string;
  Apellidos: string;
  DNI: string;
  Correo: string;
  Telefono: string;
  Direccion: string;
  Fecha_Nacimiento: string;
  Historial_Medico: string;
  created_at?: string;
}

interface PatientContextType {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  addPatient: (patient: Omit<Patient, 'id' | 'created_at'>) => Promise<void>;
  updatePatient: (id: string, patient: Partial<Patient>) => Promise<void>;
  deletePatient: (id: string) => Promise<void>;
  getPatientById: (id: string) => Promise<Patient | null>;
  getPatientByDNI: (dni: string) => Promise<Patient | null>;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Funciones mock que no hacen nada para evitar errores
  const addPatient = async (patient: Omit<Patient, 'id' | 'created_at'>) => {
    toast.success('Funcionalidad de pacientes deshabilitada temporalmente');
  };

  const updatePatient = async (id: string, patient: Partial<Patient>) => {
    toast.success('Funcionalidad de pacientes deshabilitada temporalmente');
  };

  const deletePatient = async (id: string) => {
    toast.success('Funcionalidad de pacientes deshabilitada temporalmente');
  };

  const getPatientById = async (id: string): Promise<Patient | null> => {
    return null;
  };

  const getPatientByDNI = async (dni: string): Promise<Patient | null> => {
    return null;
  };

  const value = {
    patients,
    loading,
    error,
    addPatient,
    updatePatient,
    deletePatient,
    getPatientById,
    getPatientByDNI,
  };

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  );
};

export const usePatients = () => {
  const context = useContext(PatientContext);
  if (context === undefined) {
    throw new Error('usePatients debe ser usado dentro de un PatientProvider');
  }
  return context;
}; 