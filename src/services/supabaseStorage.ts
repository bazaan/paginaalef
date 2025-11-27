import { supabase } from './supabase';

console.log('Supabase storage deshabilitado temporalmente para usar imagen estática del calendario');

/**
 * Inicializa los buckets de almacenamiento necesarios para la aplicación
 */
export const initializeStorage = async (): Promise<void> => {
  console.log('Storage deshabilitado - usando imagen estática del calendario');
  return Promise.resolve();
};

// Función para subir una imagen
export const uploadPatientImage = async (file: File, patientId: string): Promise<string | null> => {
  console.log('Upload de imágenes deshabilitado - usando imagen estática del calendario');
  return Promise.resolve(null);
};

// Función para eliminar una imagen
export const deletePatientImage = async (fileName: string): Promise<boolean> => {
  console.log('Eliminación de imágenes deshabilitada - usando imagen estática del calendario');
  return Promise.resolve(true);
}; 