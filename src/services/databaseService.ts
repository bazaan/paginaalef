import { supabase } from '../config/supabase';
import { Paciente, Tratamiento, Cita } from '../types/database';

// Servicios para Pacientes
export const pacientesService = {
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('citass_clinicas')
        .select('*');
      
      if (error) throw error;
      return data as Paciente[];
    } catch (error) {
      console.error('Error en getAll pacientes:', error);
      throw error;
    }
  },

  async create(paciente: Omit<Paciente, 'id' | 'created_at'>) {
    try {
      const { data, error } = await supabase
        .from('citass_clinicas')
        .insert([paciente])
        .select()
        .single();
      
      if (error) throw error;
      return data as Paciente;
    } catch (error) {
      console.error('Error en create paciente:', error);
      throw error;
    }
  },

  async update(id: string, paciente: Partial<Paciente>) {
    try {
      const { data, error } = await supabase
        .from('citass_clinicas')
        .update(paciente)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data as Paciente;
    } catch (error) {
      console.error('Error en update paciente:', error);
      throw error;
    }
  },

  async delete(id: string) {
    try {
      const { error } = await supabase
        .from('citass_clinicas')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
    } catch (error) {
      console.error('Error en delete paciente:', error);
      throw error;
    }
  }
};

// Servicios para Tratamientos
export const tratamientosService = {
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('Tratamiento_clinicas')
        .select('*')
        .order('Tratamiento', { ascending: true });
      if (error) throw error;
      return data || [];
    } catch (error: any) {
      throw new Error(error.message || 'Error al cargar los tratamientos');
    }
  },

  async create(tratamiento: Tratamiento): Promise<Tratamiento | null> {
    try {
      const { data, error } = await supabase
        .from('Tratamiento_clinicas')
        .insert(tratamiento)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error: any) {
      throw error;
    }
  },

  async update(tratamiento: Tratamiento): Promise<Tratamiento | null> {
    try {
      const { data, error } = await supabase
        .from('Tratamiento_clinicas')
        .update(tratamiento)
        .eq('Tratamiento', tratamiento.Tratamiento)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error: any) {
      throw error;
    }
  },

  async delete(nombreTratamiento: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('Tratamiento_clinicas')
        .delete()
        .eq('Tratamiento', nombreTratamiento);

      if (error) throw error;
    } catch (error: any) {
      throw new Error(error.message || 'Error al eliminar el tratamiento');
    }
  }
};

// Servicios para Citas
export const citasService = {
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('citas_clinicas')
        .select('*')
        .order('dia_cita', { ascending: true })
        .order('inicio_cita', { ascending: true });

      if (error) {
        console.error('Error al obtener citas:', error);
        throw new Error(error.message);
      }
      
      return data || [];
    } catch (error: any) {
      console.error('Error en getAll de citas:', error);
      throw new Error(`Error al obtener citas: ${error.message}`);
    }
  },

  async create(appointment: any) {
    try {
      // Verificar si ya existe una cita en esa fecha y hora (inicio_cita)
      const { data: existingAppointments, error: checkError } = await supabase
        .from('citas_clinicas')
        .select('*')
        .eq('dia_cita', appointment.dia_cita)
        .eq('inicio_cita', appointment.inicio_cita);

      if (checkError) {
        throw new Error(`Error al verificar conflictos: ${checkError.message}`);
      }

      if (existingAppointments && existingAppointments.length > 0) {
        throw new Error('Ya existe una cita programada para esa fecha y hora.');
      }

      // Insertar la cita con los campos correctos
      const { keyprimary, Notas, ...rest } = appointment;
      const newAppointment = {
        ...rest,
        recordatorio_enviado: appointment.recordatorio_enviado || false
      };
      
      const { data, error } = await supabase
        .from('citas_clinicas')
        .insert([newAppointment])
        .select();

      if (error) {
        throw new Error(`Error al crear cita: ${error.message}`);
      }
      
      return data?.[0] || null;
    } catch (error: any) {
      console.error('Error en create de citas:', error);
      throw new Error(error.message || 'Error al crear la cita');
    }
  },

  async update(id: string, appointmentData: any) {
    try {
      // Verificar que la cita exista
      const { data: existingAppointment, error: checkError } = await supabase
        .from('citas_clinicas')
        .select('*')
        .eq('id', id)
        .single();

      if (checkError) {
        throw new Error(`Error al verificar la cita: ${checkError.message}`);
      }

      if (!existingAppointment) {
        throw new Error('La cita que intenta actualizar no existe.');
      }

      // Verificar conflictos si cambió dia_cita/inicio_cita
      if (
        (appointmentData.dia_cita && appointmentData.dia_cita !== existingAppointment.dia_cita) ||
        (appointmentData.inicio_cita && appointmentData.inicio_cita !== existingAppointment.inicio_cita)
      ) {
        const { data: conflicts, error: conflictError } = await supabase
          .from('citas_clinicas')
          .select('*')
          .eq('dia_cita', appointmentData.dia_cita || existingAppointment.dia_cita)
          .eq('inicio_cita', appointmentData.inicio_cita || existingAppointment.inicio_cita)
          .neq('id', id);

        if (conflictError) {
          throw new Error(`Error al verificar conflictos: ${conflictError.message}`);
        }

        if (conflicts && conflicts.length > 0) {
          throw new Error('Ya existe otra cita programada para esa fecha y hora.');
        }
      }

      // Actualizar la cita
      const { data, error } = await supabase
        .from('citas_clinicas')
        .update(appointmentData)
        .eq('id', id)
        .select();

      if (error) {
        throw new Error(`Error al actualizar cita: ${error.message}`);
      }
      
      return data?.[0] || null;
    } catch (error: any) {
      console.error('Error en update de citas:', error);
      throw new Error(error.message || 'Error al actualizar la cita');
    }
  },

  async delete(id: string) {
    try {
      const { error } = await supabase
        .from('citas_clinicas')
        .delete()
        .eq('id', id);

      if (error) {
        throw new Error(`Error al eliminar cita: ${error.message}`);
      }
      
      return true;
    } catch (error: any) {
      console.error('Error en delete de citas:', error);
      throw new Error(error.message || 'Error al eliminar la cita');
    }
  },

  async getByDateRange(startDate: string, endDate: string) {
    try {
      const { data, error } = await supabase
        .from('citas_clinicas')
        .select('*')
        .gte('dia_cita', startDate)
        .lte('dia_cita', endDate)
        .order('dia_cita', { ascending: true })
        .order('inicio_cita', { ascending: true });

      if (error) {
        throw new Error(error.message);
      }
      
      return data || [];
    } catch (error: any) {
      console.error('Error en getByDateRange de citas:', error);
      throw new Error(`Error al obtener citas por rango de fechas: ${error.message}`);
    }
  }
}; 