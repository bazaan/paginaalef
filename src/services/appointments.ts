import { supabase } from './supabase';

export interface Appointment {
  id: number;
  PacienteId: number;
  Fecha: string;
  Hora: string;
  Tipo: string;
  Estado: string;
  Notas: string;
  createdAt: string;
  updatedAt: string;
}

export const getAppointments = async (): Promise<Appointment[]> => {
  try {
    const { data, error } = await supabase
      .from('citas')
      .select('*')
      .order('Fecha', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('Error al obtener citas:', err);
    return [];
  }
};

export const getAppointmentById = async (id: number): Promise<Appointment | null> => {
  try {
    const { data, error } = await supabase
      .from('citas')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error al obtener cita:', err);
    return null;
  }
};

export const createAppointment = async (appointment: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Appointment | null> => {
  try {
    const { data, error } = await supabase
      .from('citas')
      .insert([{
        ...appointment,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error al crear cita:', err);
    return null;
  }
};

export const updateAppointment = async (id: number, appointment: Partial<Appointment>): Promise<Appointment | null> => {
  try {
    const { data, error } = await supabase
      .from('citas')
      .update({
        ...appointment,
        updatedAt: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error('Error al actualizar cita:', err);
    return null;
  }
};

export const deleteAppointment = async (id: number): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('citas')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Error al eliminar cita:', err);
    return false;
  }
};

export const getAppointmentsByDate = async (date: string): Promise<Appointment[]> => {
  try {
    const { data, error } = await supabase
      .from('citas')
      .select('*')
      .eq('Fecha', date)
      .order('Hora', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('Error al obtener citas por fecha:', err);
    return [];
  }
};

export const getAppointmentsByPatient = async (patientId: number): Promise<Appointment[]> => {
  try {
    const { data, error } = await supabase
      .from('citas')
      .select('*')
      .eq('PacienteId', patientId)
      .order('Fecha', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error('Error al obtener citas por paciente:', err);
    return [];
  }
}; 