-- Crear tabla de citas clínicas
CREATE TABLE IF NOT EXISTS public.citas_clinicas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    paciente_id UUID REFERENCES public.pacientes_clinica(id) ON DELETE CASCADE,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'confirmada', 'completada', 'cancelada')),
    notas TEXT,
    tratamiento_id UUID REFERENCES public.tratamientos_clinica(id)
);

-- Crear índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_citas_fecha ON public.citas_clinicas(fecha);
CREATE INDEX IF NOT EXISTS idx_citas_estado ON public.citas_clinicas(estado);
CREATE INDEX IF NOT EXISTS idx_citas_paciente ON public.citas_clinicas(paciente_id);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.citas_clinicas ENABLE ROW LEVEL SECURITY;

-- Crear política para permitir acceso a usuarios autenticados
CREATE POLICY "Permitir acceso completo a usuarios autenticados" 
ON public.citas_clinicas 
FOR ALL 
USING (auth.role() = 'authenticated');

-- Comentarios de la tabla
COMMENT ON TABLE public.citas_clinicas IS 'Tabla para almacenar las citas de la clínica';
COMMENT ON COLUMN public.citas_clinicas.id IS 'Identificador único de la cita';
COMMENT ON COLUMN public.citas_clinicas.created_at IS 'Fecha y hora de creación del registro';
COMMENT ON COLUMN public.citas_clinicas.paciente_id IS 'Referencia al paciente de la cita';
COMMENT ON COLUMN public.citas_clinicas.fecha IS 'Fecha de la cita';
COMMENT ON COLUMN public.citas_clinicas.hora IS 'Hora de la cita';
COMMENT ON COLUMN public.citas_clinicas.estado IS 'Estado de la cita (pendiente, confirmada, completada, cancelada)';
COMMENT ON COLUMN public.citas_clinicas.notas IS 'Notas adicionales sobre la cita';
COMMENT ON COLUMN public.citas_clinicas.tratamiento_id IS 'Referencia al tratamiento asociado (opcional)'; 