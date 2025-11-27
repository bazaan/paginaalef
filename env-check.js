console.log('==== VERIFICACIÓN DE VARIABLES DE ENTORNO ====');

// Comprobar si existe .env
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

try {
  if (fs.existsSync('.env')) {
    console.log('✅ Archivo .env encontrado');
    
    // Leer contenido del archivo .env
    const envContent = fs.readFileSync('.env', 'utf8');
    
    // Verificar variables específicas
    if (envContent.includes('VITE_SUPABASE_URL=')) {
      console.log('✅ VITE_SUPABASE_URL configurada');
    } else {
      console.log('❌ VITE_SUPABASE_URL no encontrada en .env');
    }
    
    if (envContent.includes('VITE_SUPABASE_ANON_KEY=')) {
      console.log('✅ VITE_SUPABASE_ANON_KEY configurada');
    } else {
      console.log('❌ VITE_SUPABASE_ANON_KEY no encontrada en .env');
    }
    
  } else {
    console.log('❌ Archivo .env NO encontrado');
    
    // Crear plantilla de .env
    console.log('\nCreando plantilla de .env...');
    const envTemplate = 
`# Configuración de Supabase
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anon_de_supabase

# Otras configuraciones
`;
    
    fs.writeFileSync('.env.template', envTemplate);
    console.log('✅ Archivo .env.template creado. Complete este archivo y renómbrelo a .env');
  }
} catch (err) {
  console.error('Error al verificar .env:', err);
}

console.log('\n==== INSTRUCCIONES ====');
console.log('1. Asegúrese de que el archivo .env existe en la raíz del proyecto');
console.log('2. El archivo debe contener las siguientes variables:');
console.log('   VITE_SUPABASE_URL=https://su-proyecto.supabase.co');
console.log('   VITE_SUPABASE_ANON_KEY=su-clave-anonima');
console.log('3. Reinicie el servidor después de modificar .env');
console.log('\nPara obtener estos valores:');
console.log('1. Inicie sesión en su proyecto de Supabase');
console.log('2. Vaya a Project Settings > API');
console.log('3. Copie los valores de "Project URL" y "anon public" key');
console.log('========================================'); 