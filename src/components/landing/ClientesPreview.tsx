import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  Grid,
  Avatar,
  Paper,
  Tabs,
  Tab,
  Chip,
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EventIcon from '@mui/icons-material/Event';
import EmailIcon from '@mui/icons-material/Email';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import PhoneIcon from '@mui/icons-material/Phone';
import HistoryIcon from '@mui/icons-material/History';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import AssignmentIcon from '@mui/icons-material/Assignment';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import FolderIcon from '@mui/icons-material/Folder';
import HomeIcon from '@mui/icons-material/Home';

const ClientesPreview = () => {
  // Estado para las pestañas
  const [tabValue, setTabValue] = React.useState(0);
  // Estado para el modal de paciente
  const [pacienteSeleccionado, setPacienteSeleccionado] = React.useState(null);
  // Estado para el tab del detalle de paciente
  const [detailTabValue, setDetailTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleDetailTabChange = (event, newValue) => {
    setDetailTabValue(newValue);
  };

  const handleOpenPaciente = (paciente) => {
    setPacienteSeleccionado(paciente);
  };

  const handleClosePaciente = () => {
    setPacienteSeleccionado(null);
    setDetailTabValue(0);
  };

  // Datos de clientes/pacientes
  const pacientes = [
    {
      id: '72232125',
      nombre: 'Juan Pablo Bazán',
      iniciales: 'JP',
      color: '#4b69bd',
      email: 'juan.bazan@gmail.com',
      telefono: '+51 923 456 789',
      edad: 35,
      genero: 'Masculino',
      direccion: 'Av. Arequipa 1250, Lince, Lima',
      fechaNacimiento: '10/05/1990',
      ultimaCita: {
        fecha: '15 de mayo de 2025',
        hora: '16:00',
        tipo: 'Rinoplastia'
      },
      historico: [
        { fecha: '15/05/2025', tipo: 'Rinoplastia', estado: 'Programada', doctor: 'Dr. Luis Mendoza' },
        { fecha: '03/03/2025', tipo: 'Evaluación', estado: 'Completada', doctor: 'Dr. Luis Mendoza' },
        { fecha: '15/01/2025', tipo: 'Consulta inicial', estado: 'Completada', doctor: 'Dra. María Santos' }
      ],
      expediente: {
        alergias: 'Ninguna conocida',
        enfermedades: 'Hipertensión leve',
        medicamentos: 'Losartán 50mg',
        antecedentes: 'Cirugía de apéndice (2019)'
      },
      pagos: [
        { fecha: '03/03/2025', concepto: 'Evaluación', monto: '$150.00', estado: 'Pagado' },
        { fecha: '15/01/2025', concepto: 'Consulta inicial', monto: '$100.00', estado: 'Pagado' }
      ]
    },
    {
      id: '73705544',
      nombre: 'Julio Zumaeta',
      iniciales: 'JZ',
      color: '#e74c3c',
      email: 'julio.zumaeta@gmail.com',
      telefono: '+51 987 654 321',
      edad: 42,
      genero: 'Masculino',
      direccion: 'Jr. Huáscar 1780, Jesús María, Lima',
      fechaNacimiento: '22/07/1983',
      ultimaCita: {
        fecha: '10 de mayo de 2025',
        hora: '13:00',
        tipo: 'Rinoplastia'
      },
      historico: [
        { fecha: '10/05/2025', tipo: 'Rinoplastia', estado: 'Programada', doctor: 'Dra. Ana Vargas' },
        { fecha: '25/04/2025', tipo: 'Evaluación', estado: 'Completada', doctor: 'Dra. Ana Vargas' },
        { fecha: '10/04/2025', tipo: 'Consulta inicial', estado: 'Completada', doctor: 'Dr. Carlos Díaz' }
      ],
      expediente: {
        alergias: 'Penicilina',
        enfermedades: 'Ninguna',
        medicamentos: 'Ninguno',
        antecedentes: 'Ninguno'
      },
      pagos: [
        { fecha: '25/04/2025', concepto: 'Evaluación', monto: '$150.00', estado: 'Pagado' },
        { fecha: '10/04/2025', concepto: 'Consulta inicial', monto: '$100.00', estado: 'Pagado' }
      ]
    },
    {
      id: '73705545',
      nombre: 'Carmen Vásquez',
      iniciales: 'CV',
      color: '#2ecc71',
      email: 'carmen.vasquez@gmail.com',
      telefono: '+51 912 345 678',
      edad: 29,
      genero: 'Femenino',
      direccion: 'Calle Los Pinos 450, San Isidro, Lima',
      fechaNacimiento: '12/12/1996',
      ultimaCita: {
        fecha: '9 de mayo de 2025',
        hora: '10:30',
        tipo: 'Consulta'
      },
      historico: [
        { fecha: '09/05/2025', tipo: 'Consulta', estado: 'Programada', doctor: 'Dr. Pedro Luna' },
        { fecha: '15/03/2025', tipo: 'Tratamiento facial', estado: 'Completada', doctor: 'Dra. Laura Paz' },
        { fecha: '02/02/2025', tipo: 'Evaluación', estado: 'Completada', doctor: 'Dra. Laura Paz' }
      ],
      expediente: {
        alergias: 'Polen',
        enfermedades: 'Asma leve',
        medicamentos: 'Inhalador (según necesidad)',
        antecedentes: 'Ninguno'
      },
      pagos: [
        { fecha: '15/03/2025', concepto: 'Tratamiento facial', monto: '$300.00', estado: 'Pagado' },
        { fecha: '02/02/2025', concepto: 'Evaluación', monto: '$150.00', estado: 'Pagado' }
      ]
    },
    {
      id: '74805123',
      nombre: 'Miguel Herrera',
      iniciales: 'MH',
      color: '#f39c12',
      email: 'miguel.herrera@gmail.com',
      telefono: '+51 945 678 123',
      edad: 48,
      genero: 'Masculino',
      direccion: 'Av. Brasil 3540, Magdalena, Lima',
      fechaNacimiento: '03/09/1977',
      ultimaCita: {
        fecha: '12 de mayo de 2025',
        hora: '14:45',
        tipo: 'Control'
      },
      historico: [
        { fecha: '12/05/2025', tipo: 'Control', estado: 'Programada', doctor: 'Dra. Claudia Reyes' },
        { fecha: '15/04/2025', tipo: 'Tratamiento', estado: 'Completada', doctor: 'Dra. Claudia Reyes' },
        { fecha: '20/03/2025', tipo: 'Evaluación', estado: 'Completada', doctor: 'Dr. Martín Guerra' }
      ],
      expediente: {
        alergias: 'Mariscos',
        enfermedades: 'Hipertensión, Diabetes tipo 2',
        medicamentos: 'Metformina 850mg, Enalapril 10mg',
        antecedentes: 'Cirugía de vesícula (2020)'
      },
      pagos: [
        { fecha: '15/04/2025', concepto: 'Tratamiento', monto: '$450.00', estado: 'Pagado' },
        { fecha: '20/03/2025', concepto: 'Evaluación', monto: '$150.00', estado: 'Pagado' }
      ]
    }
  ];

  React.useEffect(() => {
    if (pacienteSeleccionado) return; // No rotar si el modal está abierto
    const tabCount = 3;
    const interval = setInterval(() => {
      setTabValue((prev) => (prev + 1) % tabCount);
    }, 8000);
    return () => clearInterval(interval);
  }, [pacienteSeleccionado]);

  // Renderiza la ficha detallada del paciente
  const renderPacienteDetalle = () => {
    if (!pacienteSeleccionado) return null;

    return (
      <Dialog 
        open={!!pacienteSeleccionado} 
        onClose={handleClosePaciente}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Avatar
                sx={{
                  bgcolor: pacienteSeleccionado.color,
                  width: 40,
                  height: 40,
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  mr: 2
                }}
              >
                {pacienteSeleccionado.iniciales}
              </Avatar>
              <Typography variant="h6">
                {pacienteSeleccionado.nombre}
              </Typography>
            </Box>
            <IconButton onClick={handleClosePaciente} aria-label="cerrar">
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <Box sx={{ px: 3, pb: 1 }}>
          <Tabs 
            value={detailTabValue} 
            onChange={handleDetailTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ 
              '& .MuiTab-root': { 
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.9rem'
              }
            }}
          >
            <Tab 
              icon={<PersonIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Información personal" 
            />
            <Tab 
              icon={<CalendarMonthIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Historial de citas" 
            />
            <Tab 
              icon={<FolderIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Expediente médico" 
            />
            <Tab 
              icon={<CreditCardIcon sx={{ fontSize: 18 }} />} 
              iconPosition="start" 
              label="Pagos" 
            />
          </Tabs>
        </Box>

        <DialogContent>
          {/* Información personal */}
          {detailTabValue === 0 && (
            <List>
              <ListItem>
                <ListItemIcon>
                  <PersonIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Nombre completo" 
                  secondary={pacienteSeleccionado.nombre} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <AssignmentIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="ID" 
                  secondary={pacienteSeleccionado.id} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <EmailIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Correo electrónico" 
                  secondary={pacienteSeleccionado.email} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <PhoneIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Teléfono" 
                  secondary={pacienteSeleccionado.telefono} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <EventIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Fecha de nacimiento" 
                  secondary={pacienteSeleccionado.fechaNacimiento} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <PersonIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Edad" 
                  secondary={`${pacienteSeleccionado.edad} años`} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <PersonIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Género" 
                  secondary={pacienteSeleccionado.genero} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <HomeIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Dirección" 
                  secondary={pacienteSeleccionado.direccion} 
                />
              </ListItem>
            </List>
          )}

          {/* Historial de citas */}
          {detailTabValue === 1 && (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Fecha</TableCell>
                    <TableCell>Tipo</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Doctor</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pacienteSeleccionado.historico.map((cita, index) => (
                    <TableRow key={index}>
                      <TableCell>{cita.fecha}</TableCell>
                      <TableCell>{cita.tipo}</TableCell>
                      <TableCell>
                        <Chip 
                          label={cita.estado} 
                          size="small"
                          color={cita.estado === 'Completada' ? 'success' : 'primary'}
                        />
                      </TableCell>
                      <TableCell>{cita.doctor}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/* Expediente médico */}
          {detailTabValue === 2 && (
            <List>
              <ListItem>
                <ListItemIcon>
                  <LocalHospitalIcon color="error" />
                </ListItemIcon>
                <ListItemText 
                  primary="Alergias" 
                  secondary={pacienteSeleccionado.expediente.alergias} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <LocalHospitalIcon color="error" />
                </ListItemIcon>
                <ListItemText 
                  primary="Enfermedades" 
                  secondary={pacienteSeleccionado.expediente.enfermedades} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <MedicalServicesIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Medicamentos" 
                  secondary={pacienteSeleccionado.expediente.medicamentos} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <HistoryIcon color="primary" />
                </ListItemIcon>
                <ListItemText 
                  primary="Antecedentes médicos" 
                  secondary={pacienteSeleccionado.expediente.antecedentes} 
                />
              </ListItem>
            </List>
          )}

          {/* Pagos */}
          {detailTabValue === 3 && (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Fecha</TableCell>
                    <TableCell>Concepto</TableCell>
                    <TableCell>Monto</TableCell>
                    <TableCell>Estado</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pacienteSeleccionado.pagos.map((pago, index) => (
                    <TableRow key={index}>
                      <TableCell>{pago.fecha}</TableCell>
                      <TableCell>{pago.concepto}</TableCell>
                      <TableCell>{pago.monto}</TableCell>
                      <TableCell>
                        <Chip 
                          label={pago.estado} 
                          size="small"
                          color={pago.estado === 'Pagado' ? 'success' : 'warning'}
                          icon={pago.estado === 'Pagado' ? <CheckCircleIcon /> : null}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        
        <DialogActions>
          <Button 
            onClick={handleClosePaciente} 
            variant="outlined"
            sx={{
              borderRadius: '20px',
              textTransform: 'none'
            }}
          >
            Cerrar
          </Button>
          <Button 
            variant="contained"
            sx={{
              borderRadius: '20px',
              bgcolor: '#2980b9',
              textTransform: 'none'
            }}
          >
            Editar paciente
          </Button>
        </DialogActions>
      </Dialog>
    );
  };

  return (
    <Box
      sx={{
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
        bgcolor: 'white',
        width: '100%',
        maxWidth: '900px',
        mx: 'auto',
        border: '1px solid rgba(0,0,0,0.08)'
      }}
    >
      {/* Pestañas de navegación */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{ 
            '& .MuiTab-root': { 
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '0.95rem'
            }
          }}
        >
          <Tab 
            icon={<PersonIcon sx={{ fontSize: 20 }} />} 
            iconPosition="start" 
            label="Todos los Pacientes" 
            sx={{ color: '#2980b9' }}
          />
          <Tab 
            icon={<AccessTimeIcon sx={{ fontSize: 20 }} />} 
            iconPosition="start" 
            label="Citas Pasadas" 
            sx={{ color: '#7f8c8d' }}
          />
          <Tab 
            icon={<EventIcon sx={{ fontSize: 20 }} />} 
            iconPosition="start" 
            label="Citas Próximas" 
            sx={{ color: '#7f8c8d' }}
          />
        </Tabs>
      </Box>

      {/* Contenido */}
      <Box sx={{ p: 3 }}>
        <Typography variant="body1" color="text.secondary" gutterBottom>
          {pacientes.length} pacientes encontrados, ordenados por última visita
        </Typography>

        <Grid container spacing={3} sx={{ mt: 1 }}>
          {pacientes.map((paciente) => (
            <Grid item xs={12} sm={6} key={paciente.id}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '10px',
                  bgcolor: '#f8fafc',
                  border: '1px solid rgba(0,0,0,0.06)',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                    transform: 'translateY(-2px)'
                  }
                }}
                onClick={() => handleOpenPaciente(paciente)}
              >
                <IconButton 
                  size="small"
                  sx={{ position: 'absolute', top: 10, right: 10 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    // Solo abrir menú en la versión real
                  }}
                >
                  <MoreVertIcon fontSize="small" />
                </IconButton>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: paciente.color,
                      width: 50,
                      height: 50,
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      mr: 2
                    }}
                  >
                    {paciente.iniciales}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" component="h3" fontWeight="600">
                      {paciente.nombre}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
                    >
                      <span style={{ color: '#777', fontSize: '0.9rem' }}>ID:</span> {paciente.id}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <EventIcon sx={{ color: '#7f8c8d', fontSize: '1.1rem' }} />
                    <Typography variant="body2">
                      {paciente.ultimaCita.fecha}
                    </Typography>
                    <AccessTimeIcon sx={{ color: '#7f8c8d', fontSize: '1.1rem', ml: 1 }} />
                    <Typography variant="body2">
                      {paciente.ultimaCita.hora}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <MedicalServicesIcon sx={{ color: '#7f8c8d', fontSize: '1.1rem' }} />
                    <Typography variant="body2">
                      {paciente.ultimaCita.tipo}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <EmailIcon sx={{ color: '#7f8c8d', fontSize: '1.1rem' }} />
                    <Typography variant="body2">
                      {paciente.email}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<HistoryIcon />}
                    sx={{ 
                      textTransform: 'none', 
                      borderRadius: '20px',
                      color: '#3498db',
                      borderColor: '#3498db'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenPaciente(paciente);
                      setDetailTabValue(1); // Ir directo a la pestaña de historial
                    }}
                  >
                    Historial
                  </Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Modal de detalle de paciente */}
      {renderPacienteDetalle()}
    </Box>
  );
};

export default ClientesPreview; 