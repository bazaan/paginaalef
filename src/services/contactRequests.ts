import { supabase } from '../config/supabase';

export interface ContactRequest {
  nombre: string;
  email: string;
  telefono: string;
  nombre_clinica: string;
  mensaje?: string;
}

export const submitContactRequest = async (contactData: ContactRequest) => {
  try {
    const { data, error } = await supabase
      .from('contact_requests')
      .insert([contactData]);
    
    if (error) {
      console.error('Error al enviar solicitud de contacto:', error);
      throw error;
    }
    
    return { success: true, data };
  } catch (err) {
    console.error('Excepción al enviar solicitud de contacto:', err);
    return { success: false, error: err };
  }
}; 