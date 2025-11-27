import React, { useState } from 'react';
import { Box, Container, Typography, IconButton, Stack, Link, Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import Logo from '../common/Logo';

const socialLinks = [
  {
    icon: <LinkedInIcon />, url: 'https://www.linkedin.com/company/alef-ia/', color: '#0A66C2', label: 'LinkedIn'
  },
  {
    icon: <InstagramIcon />, url: 'https://www.instagram.com/company.alef/', color: '#E1306C', label: 'Instagram'
  },
  {
    icon: <WhatsAppIcon />, url: 'https://wa.me/51902215511?text=Hola%20Alef%2C%20quisiera%20más%20información', color: '#25D366', label: 'WhatsApp'
  },
  {
    icon: <EmailIcon />, url: 'mailto:info@alefcompany.online', color: '#1976d2', label: 'Email'
  },
];

const privacyFull = `
AVISO DE PRIVACIDAD DE ALEF COMPANY

1. Responsable del Tratamiento
Alef Company es responsable del tratamiento de los datos personales recabados a través de sus servicios de RECEPCIONISTAS IA para clínicas médicas y estéticas.

2. Datos Recabados
Se recaban datos de identificación, contacto, información clínica y de uso de los RECEPCIONISTAS IA, tanto de usuarios profesionales como de pacientes, según corresponda.

3. Finalidad del Tratamiento
Los datos se utilizan para la prestación de servicios de RECEPCIONISTAS IA, automatización de atención al cliente, agendamiento de citas, envío de recordatorios, comunicación, soporte técnico y mejora continua de nuestros servicios. No se utilizarán para fines distintos sin consentimiento previo.

4. Confidencialidad y Seguridad
Los datos personales serán tratados con estricta confidencialidad y se implementan medidas de seguridad técnicas, administrativas y físicas para protegerlos contra daño, pérdida, alteración, acceso o uso no autorizado.

5. Derechos del Usuario (ARCO)
El titular de los datos puede ejercer sus derechos de acceso, rectificación, cancelación y oposición (ARCO) enviando una solicitud a info@alefcompany.online. Se atenderán conforme a la normativa aplicable.

6. Transferencias
No se transferirán datos personales a terceros sin consentimiento, salvo obligación legal o requerimiento de autoridad competente.

7. Cambios al Aviso de Privacidad
Alef Company podrá modificar este aviso en cualquier momento. Las modificaciones serán publicadas en nuestros canales de comunicación.

Para cualquier duda o ejercicio de derechos, contáctanos en info@alefcompany.online.
`;

const termsFull = `
TÉRMINOS Y CONDICIONES DE USO DE ALEF COMPANY

1. Objeto y Aceptación
El presente documento regula el acceso y uso de los servicios de RECEPCIONISTAS IA de Alef Company, destinados a la automatización de atención al cliente en clínicas médicas y estéticas. El uso de nuestros servicios implica la aceptación plena de estos términos y condiciones.

2. Uso de los Servicios
El usuario se compromete a utilizar nuestros RECEPCIONISTAS IA de manera responsable, únicamente para fines profesionales y conforme a la legislación vigente. Queda prohibido el uso para actividades ilícitas, fraudulentas o que vulneren derechos de terceros.

3. Propiedad Intelectual
Todos los derechos de propiedad intelectual sobre los RECEPCIONISTAS IA, software, diseño, logotipos, bases de datos y contenidos pertenecen a Alef Company o sus licenciantes. El usuario no podrá copiar, modificar, distribuir, vender o explotar ningún elemento de nuestros servicios sin autorización expresa.

4. Privacidad y Protección de Datos
Alef Company cumple con la normativa de protección de datos aplicable. Los datos personales y clínicos serán tratados con confidencialidad y seguridad, conforme a nuestro Aviso de Privacidad. El usuario es responsable de obtener el consentimiento de sus pacientes para el tratamiento de sus datos.

5. Responsabilidad y Limitaciones
Nuestros RECEPCIONISTAS IA proporcionan asistencia automatizada para la atención al cliente, pero no sustituyen el criterio profesional médico. Alef Company no se responsabiliza por decisiones clínicas tomadas exclusivamente en base a la información generada por la IA. El usuario asume la responsabilidad de validar y supervisar los procesos automatizados.

6. Modificaciones y Actualizaciones
Alef Company podrá modificar estos términos y la funcionalidad de los RECEPCIONISTAS IA en cualquier momento. Los cambios serán notificados a través de nuestros canales de comunicación o por correo electrónico. El uso continuado implica la aceptación de las modificaciones.

7. Soporte y Contacto
Para consultas técnicas, soporte o sugerencias sobre nuestros RECEPCIONISTAS IA, el usuario puede contactar a Alef Company en info@alefcompany.online.

8. Cumplimiento Legal y Jurisdicción
El usuario se compromete a cumplir con la normativa sanitaria y de protección de datos aplicable en su país. Cualquier controversia será resuelta conforme a la legislación peruana y ante los tribunales competentes de Lima, Perú.

Si no está de acuerdo con estos términos, por favor absténgase de utilizar nuestros servicios.
`;

const FootPage: React.FC = () => {
  const [openModal, setOpenModal] = useState<'privacidad' | 'terminos' | null>(null);

  return (
    <Box
      sx={{
        bgcolor: '#1976d2',
        borderTop: 'none',
        py: { xs: 6, md: 10 },
        mt: { xs: 6, md: 10 },
        color: '#fff',
        boxShadow: '0 -8px 32px 0 rgba(25, 118, 210, 0.18)',
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 } }}>
        <Stack 
          direction={{ xs: 'column', md: 'row' }} 
          spacing={{ xs: 3, md: 4 }} 
          alignItems="center" 
          justifyContent="space-between"
        >
          {/* Logo y frase */}
          <Stack 
            direction="column" 
            alignItems={{ xs: 'center', md: 'flex-start' }} 
            spacing={1} 
            sx={{ 
              mb: { xs: 2, md: 0 },
              textAlign: { xs: 'center', md: 'left' }
            }}
          >
            {/* Si tienes un logo, descomenta la línea de abajo */}
            {/* <Logo style={{ height: 48, marginBottom: 8 }} /> */}
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 900, 
                letterSpacing: 1, 
                color: '#fff', 
                mb: 0.5, 
                textShadow: '0 2px 8px rgba(0,0,0,0.18)',
                fontSize: { xs: '1.5rem', md: '1.5rem' }
              }}
            >
              Alef Company
            </Typography>
            <Typography 
              variant="subtitle1" 
              sx={{ 
                color: '#fff', 
                fontWeight: 600, 
                fontSize: { xs: '1rem', md: 20 }, 
                maxWidth: { xs: 280, md: 340 }, 
                textShadow: '0 2px 8px rgba(0,0,0,0.18)',
                textAlign: { xs: 'center', md: 'left' }
              }}
            >
              RECEPCIONISTAS IA para Clínicas
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#fff', 
                fontWeight: 400, 
                fontSize: { xs: '0.9rem', md: '1rem' }, 
                maxWidth: { xs: 280, md: 340 }, 
                textShadow: '0 2px 8px rgba(0,0,0,0.18)',
                textAlign: { xs: 'center', md: 'left' },
                mt: 1
              }}
            >
              Tu recepcionista virtual para clínicas en Perú y LATAM
            </Typography>
          </Stack>
          
          {/* Social links */}
          <Stack 
            direction="row" 
            spacing={{ xs: 1.5, md: 2 }} 
            alignItems="center"
            sx={{ mb: { xs: 2, md: 0 } }}
          >
            {socialLinks.map((link) => (
              <IconButton
                key={link.label}
                component="a"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: '#fff',
                  bgcolor: link.color,
                  borderRadius: '50%',
                  boxShadow: 4,
                  width: { xs: 48, md: 56 },
                  height: { xs: 48, md: 56 },
                  fontSize: { xs: 24, md: 30 },
                  transition: 'all 0.25s',
                  border: '3px solid #fff',
                  '&:hover': {
                    bgcolor: '#fff',
                    color: link.color,
                    transform: 'scale(1.15)',
                    boxShadow: 8,
                    borderColor: link.color
                  }
                }}
                aria-label={link.label}
              >
                {link.icon}
              </IconButton>
            ))}
          </Stack>
          {/* Nota corporativa centrada */}
          <Typography 
            variant="caption"
            sx={{ 
              color: '#fff', 
              fontWeight: 700, 
              textAlign: 'center', 
              mt: { xs: 1, md: 0 }
            }}
          >
            Recientemente hemos constituido la empresa: @Alef Company S.A.C.S
          </Typography>
          
          {/* Enlaces legales y contacto */}
          <Stack 
            direction="column" 
            alignItems={{ xs: 'center', md: 'flex-end' }} 
            spacing={1}
            sx={{ textAlign: { xs: 'center', md: 'right' } }}
          >
            <Stack 
              direction={{ xs: 'column', sm: 'row' }} 
              spacing={{ xs: 1, sm: 2 }} 
              alignItems="center"
              sx={{ mb: { xs: 1, md: 0 } }}
            >
              <Link 
                href="#" 
                underline="hover" 
                sx={{ 
                  color: '#fff', 
                  fontWeight: 700, 
                  fontSize: { xs: 15, md: 17 }, 
                  letterSpacing: 0.2, 
                  textShadow: '0 1px 4px rgba(0,0,0,0.18)' 
                }} 
                onClick={() => setOpenModal('privacidad')}
              >
                Aviso de Privacidad
              </Link>
              <Link 
                href="#" 
                underline="hover" 
                sx={{ 
                  color: '#fff', 
                  fontWeight: 700, 
                  fontSize: { xs: 15, md: 17 }, 
                  letterSpacing: 0.2, 
                  textShadow: '0 1px 4px rgba(0,0,0,0.18)' 
                }} 
                onClick={() => setOpenModal('terminos')}
              >
                Términos y Condiciones
              </Link>
            </Stack>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#fff', 
                fontWeight: 700, 
                fontSize: { xs: 15, md: 17 }, 
                mt: 1, 
                textShadow: '0 1px 4px rgba(0,0,0,0.18)',
                textAlign: { xs: 'center', md: 'right' }
              }}
            >
              Contacto: <Link href="mailto:info@alefcompany.online" underline="hover" sx={{ color: '#fff', fontWeight: 900 }}>info@alefcompany.online</Link>
            </Typography>
            <Typography 
              variant="caption" 
              sx={{ 
                color: '#fff', 
                fontWeight: 600, 
                fontSize: { xs: 13, md: 15 }, 
                mt: 1, 
                textShadow: '0 1px 4px rgba(0,0,0,0.18)',
                textAlign: { xs: 'center', md: 'right' }
              }}
            >
              © {new Date().getFullYear()} Alef Company. Todos los derechos reservados.
            </Typography>
          </Stack>
        </Stack>
        
        {/* Modal para Aviso de Privacidad y Términos */}
        <Dialog 
          open={openModal === 'privacidad'} 
          onClose={() => setOpenModal(null)} 
          maxWidth="sm" 
          fullWidth
          sx={{
            '& .MuiDialog-paper': {
              mx: { xs: 2, md: 0 }
            }
          }}
        >
          <DialogTitle sx={{ color: '#1976d2', fontWeight: 700, fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
            Aviso de Privacidad
          </DialogTitle>
          <DialogContent>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#5a6a7e', 
                whiteSpace: 'pre-line', 
                mb: 2,
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: 1.6
              }}
            >
              {privacyFull}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button 
              onClick={() => setOpenModal(null)} 
              variant="outlined" 
              sx={{ 
                borderRadius: 2,
                fontSize: { xs: '0.9rem', md: '1rem' }
              }}
            >
              Cerrar
            </Button>
          </DialogActions>
        </Dialog>
        
        <Dialog 
          open={openModal === 'terminos'} 
          onClose={() => setOpenModal(null)} 
          maxWidth="sm" 
          fullWidth
          sx={{
            '& .MuiDialog-paper': {
              mx: { xs: 2, md: 0 }
            }
          }}
        >
          <DialogTitle sx={{ color: '#1976d2', fontWeight: 700, fontSize: { xs: '1.2rem', md: '1.5rem' } }}>
            Términos y Condiciones
          </DialogTitle>
          <DialogContent>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#5a6a7e', 
                whiteSpace: 'pre-line', 
                mb: 2,
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: 1.6
              }}
            >
              {termsFull}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button 
              onClick={() => setOpenModal(null)} 
              variant="outlined" 
              sx={{ 
                borderRadius: 2,
                fontSize: { xs: '0.9rem', md: '1rem' }
              }}
            >
              Cerrar
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default FootPage; 