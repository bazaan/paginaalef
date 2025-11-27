import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../services/supabase';
import toast from 'react-hot-toast';

export interface Patient {
  id: string;
  created_at: string;
  nombre: string;
  apellido: string;
  fecha_nacimiento: string;
  telefono: string;
  email: string;
  direccion: string;
  historial_medico: string;
  google_docs_link?: string;
}

interface PatientContextType {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  addPatient: (patient: Omit<Patient, 'id' | 'created_at'>) => Promise<void>;
  updatePatient: (id: string, patient: Partial<Patient>) => Promise<void>;
  deletePatient: (id: string) => Promise<void>;
  refreshPatients: () => Promise<void>;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const PatientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshPatients = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('pacientes_clinica')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPatients(data || []);
    } catch (err) {
      const error = err as Error;
      setError(error.message);
      console.error('Error al cargar los pacientes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshPatients();

    // Suscribirse a cambios en la tabla de pacientes
    const subscription = supabase
      .channel('pacientes_clinica_changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'pacientes_clinica' }, refreshPatients)
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const addPatient = async (patient: Omit<Patient, 'id' | 'created_at'>) => {
    try {
      const { error } = await supabase.from('pacientes_clinica').insert([patient]);
      if (error) throw error;
      toast.success('Paciente agregado correctamente');
      await refreshPatients();
    } catch (err) {
      const error = err as Error;
      toast.error('Error al agregar el paciente');
      throw error;
    }
  };

  const updatePatient = async (id: string, patient: Partial<Patient>) => {
    try {
      const { error } = await supabase
        .from('pacientes_clinica')
        .update(patient)
        .eq('id', id);
      if (error) throw error;
      toast.success('Paciente actualizado correctamente');
      await refreshPatients();
    } catch (err) {
      const error = err as Error;
      toast.error('Error al actualizar el paciente');
      throw error;
    }
  };

  const deletePatient = async (id: string) => {
    try {
      const { error } = await supabase
        .from('pacientes_clinica')
        .delete()
        .eq('id', id);
      if (error) throw error;
      toast.success('Paciente eliminado correctamente');
      await refreshPatients();
    } catch (err) {
      const error = err as Error;
      toast.error('Error al eliminar el paciente');
      throw error;
    }
  };

  return (
    <PatientContext.Provider
      value={{
        patients,
        loading,
        error,
        addPatient,
        updatePatient,
        deletePatient,
        refreshPatients,
      }}
    >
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