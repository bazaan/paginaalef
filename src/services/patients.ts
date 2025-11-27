import { supabase } from './supabase';

export interface Patient {
  id: number;
  Nombre: string;
  Apellidos: string;
  DNI: string;
  FechaNacimiento: string;
  Genero: string;
  Direccion: string;
  Telefono: string;
  Email: string;
  HistorialMedico: string;
  Alergias: string;
  Medicamentos: string;
  ImagenPerfil?: string;
  createdAt: string;
  updatedAt: string;
}

export const getPatients = async (): Promise<Patient[]> => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .select('*')
      .order('createdAt', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('Error al obtener pacientes:', err);
    return [];
  }
};

export const getPatientById = async (id: number): Promise<Patient | null> => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error al obtener paciente:', err);
    return null;
  }
};

export const createPatient = async (patient: Omit<Patient, 'id' | 'createdAt' | 'updatedAt'>): Promise<Patient | null> => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .insert([{
        ...patient,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error al crear paciente:', err);
    return null;
  }
};

export const updatePatient = async (id: number, patient: Partial<Patient>): Promise<Patient | null> => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .update({
        ...patient,
        updatedAt: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error al actualizar paciente:', err);
    return null;
  }
};

export const deletePatient = async (id: number): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('pacientes')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Error al eliminar paciente:', err);
    return false;
  }
}; 