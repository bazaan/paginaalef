import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Divider,
  Paper,
  List,
  ListItem,
  ListItemText,
  Chip
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Gavel as GavelIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Business as BusinessIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

const TerminosCondiciones: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <SEOHead 
        title="Términos y Condiciones de Servicio | Alef Company"
        description="Términos y condiciones de uso de Alef Company para la recepcionista IA destinada a clínicas médicas en Perú y LATAM. Lee nuestros términos de servicio antes de utilizar nuestros servicios."
        keywords="términos y condiciones, términos de servicio, Alef Company, recepcionista IA, condiciones de uso, clínicas médicas, Perú"
        url="https://alefcompany.com/terminos-condiciones"
      />

      {/* Header */}
      <Box sx={{ 
        bgcolor: 'white', 
        borderBottom: '1px solid #e0e0e0',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <Container maxWidth="lg">
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            py: 2,
            gap: 2
          }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/')}
              sx={{ 
                color: '#1976d2',
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Volver al inicio
            </Button>
            <Divider orientation="vertical" flexItem />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <GavelIcon sx={{ color: '#1976d2', fontSize: 24 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2' }}>
                Términos y Condiciones
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h2" 
            sx={{ 
              fontWeight: 800,
              mb: 2,
              fontSize: { xs: '2rem', md: '3rem' },
              color: '#1a1a1a'
            }}
          >
            Términos y Condiciones de Servicio
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#5a6a7e',
              mb: 3
            }}
          >
            Fecha de entrada en vigor: {new Date().toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' })}
          </Typography>
          <Chip 
            label="Documento Legal" 
            color="primary" 
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
        </Box>

        {/* Introducción */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            1. Introducción y Aceptación del Contrato
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Al utilizar los servicios de Alef Company, incluido nuestro software de recepcionista IA para clínicas médicas 
            y estéticas, usted ("Usuario" o "Cliente") acepta automáticamente los presentes Términos y Condiciones de Servicio 
            ("Términos"). Este documento constituye un acuerdo vinculante entre Alef Company y usted, y debe leerse en conjunto 
            con nuestra Política de Privacidad.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Si no está de acuerdo con estos Términos, debe abstenerse de utilizar nuestros servicios. Al acceder, instalar o 
            utilizar cualquier servicio de Alef Company, usted confirma que ha leído, comprendido y acepta quedar sujeto a estos Términos.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Nos reservamos el derecho de actualizar estos Términos en cualquier momento. Cualquier modificación será notificada 
            a través de nuestra plataforma o por correo electrónico. El uso continuado de nuestros servicios después de dichas 
            modificaciones constituye su aceptación de los términos actualizados.
          </Typography>
        </Paper>

        {/* Definiciones */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            2. Definiciones
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Para los efectos de estos Términos, las siguientes definiciones serán aplicables:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText 
                primary={<strong>"Servicio" o "Servicios"</strong>}
                secondary="Se refiere a la recepcionista IA, la plataforma de automatización, integraciones con calendarios, gestión de leads, recordatorios, y cualquier otro servicio tecnológico proporcionado por Alef Company."
              />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText 
                primary={<strong>"Usuario" o "Cliente"</strong>}
                secondary="Cualquier persona física o jurídica que acceda, utilice o se registre para usar los Servicios de Alef Company, incluyendo representantes de clínicas médicas o estéticas."
              />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText 
                primary={<strong>"Aplicación" o "Plataforma"</strong>}
                secondary="El software, interfaz web, API, integraciones y cualquier componente técnico que conforma el ecosistema de servicios de Alef Company."
              />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText 
                primary={<strong>"Recepcionista IA"</strong>}
                secondary="El sistema automatizado de inteligencia artificial que facilita la atención al cliente, agendamiento de citas, comunicación y gestión de pacientes."
              />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText 
                primary={<strong>"Nosotros", "Nuestro" o "Alef Company"</strong>}
                secondary="Alef Company S.A.C.S., sociedad legalmente constituida en Perú, propietaria y operadora de la Plataforma y los Servicios."
              />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText 
                primary={<strong>"Datos del Usuario"</strong>}
                secondary="Cualquier información proporcionada por el Usuario al registrarse o utilizar los Servicios, incluyendo datos de identificación, contacto, información clínica y de pacientes."
              />
            </ListItem>
          </List>
        </Paper>

        {/* Descripción de Servicios */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            3. Descripción de los Servicios
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Alef Company proporciona una plataforma tecnológica avanzada de inteligencia artificial diseñada para automatizar 
            tareas de recepción en clínicas médicas, dentales y estéticas. Nuestros Servicios incluyen, pero no se limitan a:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Recepcionista IA que responde consultas y dudas de pacientes mediante chat automatizado" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Agendamiento automático de citas médicas y gestión de calendarios" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Envío automatizado de recordatorios de citas a pacientes" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Integración con WhatsApp Business y otras plataformas de mensajería" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Gestión de leads y seguimiento automatizado de prospectos" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Dashboard analítico con métricas de conversión y desempeño" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Integración con redes sociales para captura de leads" />
            </ListItem>
          </List>
          <Box sx={{ mt: 4, p: 3, bgcolor: '#fff3e0', borderRadius: 2, border: '1px solid #ff9800' }}>
            <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#5a6a7e', fontStyle: 'italic' }}>
              <strong>Importante:</strong> Alef Company es exclusivamente un proveedor de tecnología y automatización. 
              No brindamos servicios médicos, no participamos en la relación clínica-paciente, ni asumimos responsabilidad 
              alguna sobre las decisiones clínicas, diagnósticos, tratamientos o resultados médicos. El Usuario reconoce 
              que nuestra plataforma facilita la comunicación y gestión administrativa, pero no sustituye el criterio 
              médico ni reemplaza la atención profesional de la salud.
            </Typography>
          </Box>
        </Paper>

        {/* Registro */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            4. Registro de Usuarios y Cuentas
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Para acceder y utilizar nuestros Servicios, debe crear una cuenta registrándose en nuestra Plataforma. 
            Al registrarse, usted se compromete a:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Ser mayor de edad o tener autorización legal para contratar servicios" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Proporcionar información veraz, precisa, actual y completa durante el registro" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Aceptar expresamente estos Términos y nuestra Política de Privacidad" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Mantener la confidencialidad de su contraseña y no compartirla con terceros" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Notificar inmediatamente a Alef Company sobre cualquier uso no autorizado de su cuenta" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Actualizar su información de contacto cuando sea necesario" />
            </ListItem>
          </List>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e', mt: 3 }}>
            Alef Company se reserva el derecho de verificar la información proporcionada por los Usuarios y de negar, 
            suspender o cancelar el registro de cualquier cuenta que considere inapropiada, fraudulenta o que violente 
            estos Términos, sin previo aviso ni responsabilidad alguna.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            El Usuario es el único responsable de todas las actividades que ocurran bajo su cuenta, independientemente 
            de si fue autorizado o no por el Usuario. Alef Company no será responsable por ninguna pérdida o daño derivado 
            del incumplimiento de las obligaciones de seguridad del Usuario.
          </Typography>
        </Paper>

        {/* Uso Aceptable */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            5. Uso Aceptable
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            El Usuario se compromete a utilizar los Servicios exclusivamente para fines lícitos y de acuerdo con estos Términos. 
            Queda estrictamente prohibido:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Utilizar los Servicios para actividades ilegales, fraudulentas o que violen derechos de terceros" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Suplantar la identidad de otra persona o entidad" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Interferir con el funcionamiento, seguridad o acceso de la Plataforma" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Intentar acceder no autorizado a sistemas, datos o redes de Alef Company" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Transmitir virus, malware o cualquier código dañino" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Realizar ingeniería inversa, descompilar o desmontar el software" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Utilizar los Servicios para spamming, phishing o comunicación no solicitada" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Almacenar, compartir o transmitir contenido ofensivo, discriminatorio o inapropiado" />
            </ListItem>
          </List>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e', mt: 3 }}>
            El Usuario reconoce que es el único responsable de todo el contenido que transmita, suba, almacene o distribuya 
            a través de los Servicios, incluyendo mensajes, datos de pacientes, información médica y cualquier otra información. 
            Alef Company no revisa, aprueba ni se hace responsable del contenido generado o transmitido por los Usuarios.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            El incumplimiento de estas obligaciones puede resultar en la terminación inmediata de su cuenta y acciones legales, 
            sin perjuicio de cualquier otra acción legal disponible para Alef Company.
          </Typography>
        </Paper>

        {/* Protección de Datos */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            6. Protección de Datos y Privacidad
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            La protección de los datos personales y la privacidad de nuestros Usuarios y sus pacientes es una prioridad 
            para Alef Company. El tratamiento detallado de los datos personales se encuentra descrito en nuestra Política 
            de Privacidad, que forma parte integral de estos Términos.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Alef Company cumple con todas las normativas de protección de datos aplicables, incluyendo la Ley de Protección 
            de Datos Personales de Perú (Ley N° 29733) y, de ser necesario, las regulaciones correspondientes de otras 
            jurisdicciones latinoamericanas donde operemos.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Implementamos medidas de seguridad técnicas, administrativas y físicas diseñadas para proteger la información contra 
            acceso no autorizado, alteración, divulgación o destrucción. Estas medidas incluyen:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Encriptación de datos en tránsito y en reposo" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Autenticación de múltiples factores" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Monitoreo continuo de seguridad" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Acceso restringido a datos personales únicamente a personal autorizado" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Copias de seguridad regulares y protocolos de recuperación de datos" />
            </ListItem>
          </List>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e', mt: 3 }}>
            El Usuario reconoce que es su responsabilidad obtener el consentimiento informado de los pacientes para el 
            tratamiento de sus datos personales mediante nuestros Servicios, de acuerdo con las normativas aplicables.
          </Typography>
        </Paper>

        {/* Propiedad Intelectual */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            7. Propiedad Intelectual
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Todos los derechos de propiedad intelectual sobre la Plataforma, el software, las marcas, logos, diseños, 
            documentación, algoritmos y cualquier contenido proporcionado por Alef Company (colectivamente, el "Contenido de Alef") 
            pertenecen exclusivamente a Alef Company y/o sus licenciantes, y están protegidos por las leyes de propiedad intelectual 
            aplicables, incluyendo derechos de autor, marcas registradas y patentes.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Alef Company otorga al Usuario una licencia limitada, no exclusiva, no transferible y revocable para acceder 
            y utilizar los Servicios únicamente para sus propios fines comerciales legítimos, de acuerdo con estos Términos. 
            Esta licencia no constituye una venta ni una transferencia de derechos de propiedad.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Queda estrictamente prohibido:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Copiar, modificar, adaptar o crear trabajos derivados del Contenido de Alef" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Realizar ingeniería inversa, descompilar o desmontar el software" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Redistribuir, revender, sublicenciar o transferir los Servicios sin autorización expresa" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Usar los logos o marcas de Alef Company sin autorización previa por escrito" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Eliminar o alterar avisos de propiedad intelectual" />
            </ListItem>
          </List>
        </Paper>

        {/* Limitación de Responsabilidad */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            8. Limitación de Responsabilidad
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Los Servicios de Alef Company se proporcionan "tal cual" y "según disponibilidad", sin garantías de ningún tipo, 
            expresas o implícitas. Alef Company no garantiza que los Servicios sean ininterrumpidos, libres de errores, 
            seguros o que satisfagan todos los requisitos del Usuario.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            En la máxima medida permitida por la ley aplicable, Alef Company no será responsable de:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Daños indirectos, incidentales, especiales, consecuentes o punitivos" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Pérdida de datos, información o contenido almacenado" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Lucro cesante, pérdida de beneficios o interrupción de negocios" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Decisiones clínicas, diagnósticos, tratamientos o resultados médicos" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Calidad del servicio médico proporcionado por la clínica del Usuario" />
            </ListItem>
          </List>
          <Box sx={{ mt: 4, p: 3, bgcolor: '#e3f2fd', borderRadius: 2, border: '1px solid #1976d2' }}>
            <Typography variant="body1" sx={{ lineHeight: 1.8, color: '#5a6a7e', fontStyle: 'italic' }}>
              <strong>Reconocimiento del Usuario:</strong> El Usuario reconoce y acepta que la Recepcionista IA es una 
              herramienta de automatización y comunicación que facilita procesos administrativos. No sustituye el criterio 
              médico, la atención profesional ni la responsabilidad clínica. Alef Company no asume responsabilidad alguna 
              por la calidad, legalidad, seguridad o naturaleza de las decisiones o acciones tomadas por el Usuario o sus pacientes.
            </Typography>
          </Box>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e', mt: 3 }}>
            La responsabilidad total de Alef Company, independientemente de la teoría legal, no excederá en ningún caso 
            el monto total pagado por el Usuario a Alef Company en los doce (12) meses anteriores al evento que dio origen 
            a la reclamación.
          </Typography>
        </Paper>

        {/* Suspensión */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            9. Suspensión o Terminación
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Alef Company se reserva el derecho de suspender o cancelar inmediatamente la cuenta de cualquier Usuario y 
            su acceso a los Servicios, sin previo aviso ni responsabilidad, en caso de:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Incumplimiento de estos Términos o de la Política de Privacidad" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Uso fraudulento, ilegal o no autorizado de los Servicios" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Falta de pago de tarifas o cargos aplicables" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Representación falsa o engañosa de información" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Actividades que amenacen la seguridad o integridad de la Plataforma" />
            </ListItem>
          </List>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e', mt: 3 }}>
            El Usuario puede cancelar su suscripción y terminar el uso de los Servicios en cualquier momento, sujeto a 
            los términos del plan de facturación seleccionado. Al cancelar, el acceso a los Servicios cesará al final del 
            período de facturación actual, y el Usuario perderá todo derecho al contenido almacenado en la Plataforma.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            La suspensión o terminación no afectará ni limitará las obligaciones del Usuario que hayan surgido antes de 
            la terminación, incluyendo obligaciones de pago, o los derechos y obligaciones de las partes que por su naturaleza 
            deban subsistir.
          </Typography>
        </Paper>

        {/* Modificaciones */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            10. Modificaciones de los Términos
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Alef Company se reserva el derecho de modificar, actualizar o cambiar estos Términos en cualquier momento, 
            a su exclusiva discreción. Las modificaciones entrarán en vigor treinta (30) días después de su publicación 
            en la Plataforma, a menos que las modificaciones sean requeridas por ley o por motivos de seguridad, en cuyo 
            caso entrarán en vigor de inmediato.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Notificaremos a los Usuarios sobre cambios materiales en estos Términos mediante:
          </Typography>
          <List sx={{ pl: { xs: 2, md: 4 } }}>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Notificación prominente en la Plataforma" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Correo electrónico enviado a la dirección registrada del Usuario" />
            </ListItem>
            <ListItem sx={{ display: 'list-item', listStyleType: 'disc' }}>
              <ListItemText primary="Actualización de la fecha de 'última modificación' en este documento" />
            </ListItem>
          </List>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e', mt: 3 }}>
            El uso continuado de los Servicios después de que las modificaciones entren en vigor constituirá la aceptación 
            de los Términos modificados. Si el Usuario no está de acuerdo con las modificaciones, debe cesar el uso de 
            los Servicios y cancelar su cuenta.
          </Typography>
        </Paper>

        {/* Ley Aplicable */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            11. Ley Aplicable y Jurisdicción
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Estos Términos se regirán e interpretarán de acuerdo con las leyes de la República del Perú, sin dar efecto 
            a ninguna disposición sobre conflictos de leyes.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Cualquier controversia, reclamo o disputa que surja de o esté relacionada con estos Términos o los Servicios 
            será sometida a la jurisdicción exclusiva de los tribunales competentes de Lima, Perú, salvo que las partes 
            acuerden expresamente un mecanismo alternativo de resolución de conflictos, como mediación o arbitraje.
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Si alguna disposición de estos Términos es declarada inválida o inaplicable por un tribunal competente, la 
            validez e integridad de las disposiciones restantes permanecerá en pleno vigor y efecto.
          </Typography>
        </Paper>

        {/* Contacto */}
        <Paper sx={{ p: { xs: 3, md: 5 }, mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 3, color: '#1976d2' }}>
            12. Información de Contacto
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e' }}>
            Para cualquier consulta, solicitud o comunicación relacionada con estos Términos y Condiciones, nuestro equipo 
            de soporte legal está disponible a través de los siguientes canales:
          </Typography>
          <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <BusinessIcon sx={{ color: '#1976d2', fontSize: 28 }} />
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  Alef Company S.A.C.S.
                </Typography>
                <Typography variant="body2" sx={{ color: '#5a6a7e' }}>
                  Lima, Perú
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <EmailIcon sx={{ color: '#1976d2', fontSize: 28 }} />
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  Correo Electrónico Legal
                </Typography>
                <Typography variant="body2" sx={{ color: '#5a6a7e' }}>
                  <a href="mailto:info@alefcompany.online" style={{ color: '#1976d2', textDecoration: 'none' }}>
                    info@alefcompany.online
                  </a>
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <PhoneIcon sx={{ color: '#1976d2', fontSize: 28 }} />
              <Box>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  Teléfono de Contacto
                </Typography>
                <Typography variant="body2" sx={{ color: '#5a6a7e' }}>
                  <a href="tel:+51902215511" style={{ color: '#1976d2', textDecoration: 'none' }}>
                    +51 902 215 511
                  </a>
                </Typography>
              </Box>
            </Box>
          </Box>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: '#5a6a7e', mt: 3 }}>
            Nos comprometemos a responder a todas las consultas legales en un plazo máximo de setenta y dos (72) horas 
            hábiles.
          </Typography>
        </Paper>

        {/* CTA */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/')}
            sx={{
              bgcolor: '#1976d2',
              px: 4,
              py: 1.5,
              borderRadius: '30px',
              fontSize: '1rem',
              fontWeight: 600,
              '&:hover': {
                bgcolor: '#1565c0',
                transform: 'translateY(-2px)'
              }
            }}
          >
            Volver al Inicio
          </Button>
        </Box>

        {/* Disclaimer Footer */}
        <Box sx={{ 
          textAlign: 'center', 
          p: 4, 
          bgcolor: 'white', 
          borderRadius: 2,
          border: '1px solid #e0e0e0'
        }}>
          <Typography variant="caption" sx={{ color: '#5a6a7e', display: 'block', mb: 2 }}>
            Última actualización: {new Date().toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' })}
          </Typography>
          <Typography variant="caption" sx={{ color: '#5a6a7e' }}>
            © {new Date().getFullYear()} Alef Company S.A.C.S. Todos los derechos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default TerminosCondiciones;

