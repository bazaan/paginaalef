-- Crear tabla de pacientes
CREATE TABLE IF NOT EXISTS pacientes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    nombre TEXT NOT NULL,
    apellido TEXT NOT NULL,
    fecha_nacimiento DATE NOT NULL,
    telefono TEXT,
    email TEXT,
    direccion TEXT,
    historial_medico TEXT,
    google_docs_link TEXT
);

-- Crear tabla de citas
CREATE TABLE IF NOT EXISTS citas (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    paciente_id UUID REFERENCES pacientes(id) ON DELETE CASCADE NOT NULL,
    paciente_nombre TEXT NOT NULL,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    tipo TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'pendiente',
    notas TEXT
);

-- Crear tabla de tratamientos
CREATE TABLE IF NOT EXISTS tratamientos (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    paciente_id UUID REFERENCES pacientes(id) ON DELETE CASCADE NOT NULL,
    nombre TEXT NOT NULL,
    descripcion TEXT,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE,
    estado TEXT NOT NULL DEFAULT 'activo',
    notas TEXT
);

-- Crear políticas de seguridad RLS (Row Level Security)
ALTER TABLE pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE citas ENABLE ROW LEVEL SECURITY;
ALTER TABLE tratamientos ENABLE ROW LEVEL SECURITY;

-- Crear políticas para pacientes
CREATE POLICY "Permitir acceso completo a usuarios autenticados" ON pacientes
    FOR ALL USING (auth.role() = 'authenticated');

-- Crear políticas para citas
CREATE POLICY "Permitir acceso completo a usuarios autenticados" ON citas
    FOR ALL USING (auth.role() = 'authenticated');

-- Crear políticas para tratamientos
CREATE POLICY "Permitir acceso completo a usuarios autenticados" ON tratamientos
    FOR ALL USING (auth.role() = 'authenticated'); 