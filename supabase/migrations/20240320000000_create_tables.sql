-- Create pacientes table
CREATE TABLE IF NOT EXISTS pacientes (
    id SERIAL PRIMARY KEY,
    "Nombre" VARCHAR(100) NOT NULL,
    "Apellidos" VARCHAR(100) NOT NULL,
    "DNI" VARCHAR(20) UNIQUE NOT NULL,
    "FechaNacimiento" DATE NOT NULL,
    "Genero" VARCHAR(10) NOT NULL,
    "Direccion" TEXT,
    "Telefono" VARCHAR(20),
    "Email" VARCHAR(100),
    "HistorialMedico" TEXT,
    "Alergias" TEXT,
    "Medicamentos" TEXT,
    "ImagenPerfil" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create citas table
CREATE TABLE IF NOT EXISTS citas (
    id SERIAL PRIMARY KEY,
    "PacienteId" INTEGER REFERENCES pacientes(id) ON DELETE CASCADE,
    "Fecha" DATE NOT NULL,
    "Hora" TIME NOT NULL,
    "Tipo" VARCHAR(50) NOT NULL,
    "Estado" VARCHAR(20) NOT NULL DEFAULT 'Pendiente',
    "Notas" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row Level Security
ALTER TABLE pacientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE citas ENABLE ROW LEVEL SECURITY;

-- Create policies for pacientes
CREATE POLICY "Enable read access for all users" ON pacientes
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users only" ON pacientes
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users only" ON pacientes
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users only" ON pacientes
    FOR DELETE USING (auth.role() = 'authenticated');

-- Create policies for citas
CREATE POLICY "Enable read access for all users" ON citas
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users only" ON citas
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Enable update for authenticated users only" ON citas
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Enable delete for authenticated users only" ON citas
    FOR DELETE USING (auth.role() = 'authenticated');

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_pacientes_dni ON pacientes("DNI");
CREATE INDEX IF NOT EXISTS idx_citas_fecha ON citas("Fecha");
CREATE INDEX IF NOT EXISTS idx_citas_paciente ON citas("PacienteId");

-- Create function to update updatedAt timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW."updatedAt" = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updatedAt
CREATE TRIGGER update_pacientes_updated_at
    BEFORE UPDATE ON pacientes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_citas_updated_at
    BEFORE UPDATE ON citas
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column(); 