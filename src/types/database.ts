export interface Paciente {
  id: string;
  nombre: string;
  apellido: string;
  fecha_nacimiento: string;
  genero?: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  created_at?: string;
}

export interface Tratamiento {
  id: string;
  Tratamiento: string;
  Descripción?: string;
  Costo?: number;
  Duración?: string;
  Beneficios?: string;
  Tiempo_recuperación?: string;
  categoria?: string;
  [key: string]: any;
}

export interface Cita {
  id: string;
  inicio_cita: string; // datetime inicio
  fin_cita: string; // datetime fin
  DNI: string;
  "Nombre(s)": string;
  Apellidos: string;
  Correo: string;
  "Tratamiento de Interés": string;
  keyprimary: string;
  recordatorio_enviado: boolean;
  dia_cita: string; // fecha
  historial?: string;
} 