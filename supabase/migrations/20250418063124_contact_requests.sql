-- Crear tabla de solicitudes de contacto
CREATE TABLE IF NOT EXISTS contact_requests (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    nombre TEXT NOT NULL,
    email TEXT NOT NULL,
    telefono TEXT NOT NULL,
    nombre_clinica TEXT NOT NULL,
    mensaje TEXT,
    estado TEXT NOT NULL DEFAULT 'pendiente'
);

-- Habilitar RLS
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- Crear política para permitir inserciones públicas
CREATE POLICY "Permitir inserción pública" ON contact_requests
    FOR INSERT WITH CHECK (true);

-- Crear política para lectura por usuarios autenticados
CREATE POLICY "Permitir lectura a usuarios autenticados" ON contact_requests
    FOR SELECT USING (auth.role() = 'authenticated'); 