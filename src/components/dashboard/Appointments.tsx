import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Paper,
  MenuItem,
  Tab,
  Tabs,
  CircularProgress,
  Chip,
  IconButton,
  Stack,
  FormControl,
  InputLabel,
  Select,
  Card,
  CardContent,
  Divider,
  alpha,
  useTheme,
  Grid,
  Avatar,
  Tooltip,
  InputAdornment,
  LinearProgress,
  DialogContentText,
  FormHelperText,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  Event as EventIcon,
  AccessTime as AccessTimeIcon,
  Person as PersonIcon,
  PermIdentity as PermIdentityIcon,
  Email as EmailIcon,
  LocalHospital as LocalHospitalIcon,
  Notifications as NotificationsIcon,
  Add as AddIcon,
  Today as TodayIcon,
  CalendarMonth as CalendarMonthIcon,
  ViewList as ViewListIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Search as SearchIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Info as InfoIcon,
  Phone as PhoneIcon,
  AssignmentInd as AssignmentIndIcon,
  Comment as CommentIcon,
  Close as CloseIcon,
  LocationOn as LocationOnIcon,
  MedicalServices as MedicalServicesIcon,
  OpenInNew as OpenInNewIcon,
  NavigateNext as NavigateNextIcon
} from '@mui/icons-material';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { es } from 'date-fns/locale';
import { format, parseISO, set, addHours, isValid } from 'date-fns';
import { Cita, Paciente, Tratamiento } from '../../types/database';
import { citasService, pacientesService, tratamientosService } from '../../services/databaseService';
import { useNotification } from '../../hooks/useNotification';
import { DataGrid } from '@mui/x-data-grid';
import '../../styles/calendar.css';
import { NotificationAlert } from '../../components/NotificationAlert';
import { supabase } from '../../config/supabase';
import TratamientoChip from './TratamientoChip';
import { useNavigate } from 'react-router-dom';
import Fab from '@mui/material/Fab';
import { AppointmentForm } from '../appointments/AppointmentForm';
import Autocomplete from '@mui/material/Autocomplete';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      style={{ 
        display: value !== index ? 'none' : 'flex', 
        width: '100%', 
        height: '100%',
        flexGrow: 1,
        flexDirection: 'column'
      }}
      {...other}
    >
      {value === index && <Box sx={{ p: { xs: 1, sm: 2, md: 3 }, height: '100%', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>{children}</Box>}
    </div>
  );
}

// Paleta de colores por categoría
const CATEGORIAS = {
  cirugia: { color: '#D32F2F', bg: '#FFEBEE' }, // Rojo
  inyeccion: { color: '#1976D2', bg: '#E3F2FD' }, // Azul
  consulta: { color: '#388E3C', bg: '#E8F5E9' }, // Verde
  terapia: { color: '#7B1FA2', bg: '#F3E5F5' }, // Púrpura
  laboratorio: { color: '#0097A7', bg: '#E0F7FA' }, // Cyan
  imagenologia: { color: '#F57C00', bg: '#FFF3E0' }, // Naranja
  dental: { color: '#D81B60', bg: '#FCE4EC' }, // Rosa
  default: { color: '#546E7A', bg: '#ECEFF1' }, // Gris azulado
};

function getCategoryKey(tratamiento: string): keyof typeof CATEGORIAS {
  if (!tratamiento) return 'default';
  const t = tratamiento.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\s/g, '');
  if (t.includes('cirugia')) return 'cirugia';
  if (t.includes('inyeccion')) return 'inyeccion';
  if (t.includes('consulta')) return 'consulta';
  if (t.includes('terapia')) return 'terapia';
  if (t.includes('laboratorio')) return 'laboratorio';
  if (t.includes('imagenologia')) return 'imagenologia';
  if (t.includes('dental')) return 'dental';
  return 'default';
}

export const Appointments: React.FC = () => {
  const theme = useTheme();
  const [tabValue, setTabValue] = useState(0);
  const [appointments, setAppointments] = useState<Cita[]>([]);
  const [patients, setPatients] = useState<Paciente[]>([]);
  const [treatments, setTreatments] = useState<Tratamiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Cita | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [appointmentToView, setAppointmentToView] = useState<Cita | null>(null);
  const { showNotification, notification, hideNotification } = useNotification();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Cita>>({
    DNI: '',
    'Nombre(s)': '',
    Apellidos: '',
    Correo: '',
    'Tratamiento de Interés': '',
    recordatorio_enviado: false
  });
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [redirectToPatientDetail, setRedirectToPatientDetail] = useState<string | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [editFormData, setEditFormData] = useState<any>(null);
  const [formErrors, setFormErrors] = useState<{[key: string]: string}>({});
  const [patientDetailsOpen, setPatientDetailsOpen] = useState(false);
  const [patientData, setPatientData] = useState<any>(null);
  const [loadingPatient, setLoadingPatient] = useState(false);
  const navigate = useNavigate();
  const [openNewAppointment, setOpenNewAppointment] = useState(false);
  // 1. Estado para el modal de nueva cita desde calendario
  const [openCalendarCreate, setOpenCalendarCreate] = useState(false);
  const [calendarCreateData, setCalendarCreateData] = useState({
    paciente: null, // Objeto paciente seleccionado o null
    nombre: '',
    apellidos: '',
    dni: '',
    correo: '',
    tratamiento: '',
    dia_cita: '',
    inicio_cita: '',
    duracion: 60,
  });
  const [calendarCreateLoading, setCalendarCreateLoading] = useState(false);
  const [calendarCreateError, setCalendarCreateError] = useState('');
  const [calendarPatientOptions, setCalendarPatientOptions] = useState([]);

  // Cargar datos
  const loadData = async () => {
    setLoading(true);
    try {
      const appointmentsData = await citasService.getAll();
      setAppointments(appointmentsData || []);
    } catch (error) {
      console.error("Error al cargar citas:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadTreatments = async () => {
    try {
      const treatmentsData = await tratamientosService.getAll();
      setTreatments(treatmentsData || []);
    } catch (error) {
      console.error("Error al cargar tratamientos:", error);
    }
  };

  useEffect(() => {
    loadData();
    loadTreatments();
  }, []);

  // Función para obtener color según la categoría del tratamiento
  const getTreatmentColor = (tratamiento: string, categoria?: string) => {
    // Colores exactos para cada categoría según la interfaz
    const categoryColors = {
      consulta: { backgroundColor: '#27ae60', borderColor: '#219653', textColor: '#ffffff' },
      cirugia: { backgroundColor: '#eb5757', borderColor: '#c43030', textColor: '#ffffff' },
      inyeccion: { backgroundColor: '#2d9cdb', borderColor: '#2b84c4', textColor: '#ffffff' },
      dental: { backgroundColor: '#e84393', borderColor: '#d01884', textColor: '#ffffff' },
      imagenologia: { backgroundColor: '#f2994a', borderColor: '#e67e22', textColor: '#ffffff' },
      terapia: { backgroundColor: '#9b59b6', borderColor: '#8e44ad', textColor: '#ffffff' },
      default: { backgroundColor: '#4a6baf', borderColor: '#3f5c9e', textColor: '#ffffff' }
    };

    // Verificar categoría o intentar inferir del tratamiento
    if (categoria) {
      const categoriaLower = categoria.toLowerCase().trim();
      
      if (categoriaLower.includes('consult')) return categoryColors.consulta;
      if (categoriaLower.includes('cirug') || categoriaLower.includes('quirurg')) return categoryColors.cirugia;
      if (categoriaLower.includes('inyecc') || categoriaLower.includes('infiltr')) return categoryColors.inyeccion;
      if (categoriaLower.includes('dental') || categoriaLower.includes('diente')) return categoryColors.dental;
      if (categoriaLower.includes('imagen') || categoriaLower.includes('radio') || categoriaLower.includes('tomogr')) return categoryColors.imagenologia;
      if (categoriaLower.includes('terap') || categoriaLower.includes('rehab')) return categoryColors.terapia;
    }
    
    // Si no tenemos categoría o no coincide con ninguna categoría conocida, 
    // intentar inferir del nombre del tratamiento
    const tratamientoLower = tratamiento.toLowerCase().trim();
    
    if (tratamientoLower.includes('consult') || tratamientoLower.includes('valorac')) {
      return categoryColors.consulta;
    } else if (tratamientoLower.includes('cirug') || tratamientoLower.includes('operac') || 
               tratamientoLower.includes('rinoplast') || tratamientoLower.includes('blefaroplast')) {
      return categoryColors.cirugia;
    } else if (tratamientoLower.includes('inyecc') || tratamientoLower.includes('infiltr') || 
               tratamientoLower.includes('botox') || tratamientoLower.includes('ácido')) {
      return categoryColors.inyeccion;
    } else if (tratamientoLower.includes('dental') || tratamientoLower.includes('diente') || 
               tratamientoLower.includes('muela') || tratamientoLower.includes('ortodoncia')) {
      return categoryColors.dental;
    } else if (tratamientoLower.includes('imagen') || tratamientoLower.includes('rayos') || 
               tratamientoLower.includes('tomo') || tratamientoLower.includes('escáner')) {
      return categoryColors.imagenologia;
    } else if (tratamientoLower.includes('terap') || tratamientoLower.includes('rehab') || 
               tratamientoLower.includes('masaje') || tratamientoLower.includes('fisio')) {
      return categoryColors.terapia;
    }
    
    // Si no coincide con ninguna categoría, devolver color por defecto
    return categoryColors.default;
  };

  // Función para obtener la categoría del tratamiento en forma de texto
  const getCategoryFromTreatment = (tratamiento: string): string => {
    const tratamientoLower = tratamiento.toLowerCase().trim();
    
    if (tratamientoLower.includes('consult') || tratamientoLower.includes('valorac')) {
      return 'Consulta Médica';
    } else if (tratamientoLower.includes('cirug') || tratamientoLower.includes('operac') || 
               tratamientoLower.includes('rinoplast') || tratamientoLower.includes('blefaroplast')) {
      return 'Procedimiento Quirúrgico';
    } else if (tratamientoLower.includes('inyecc') || tratamientoLower.includes('infiltr') || 
               tratamientoLower.includes('botox') || tratamientoLower.includes('ácido')) {
      return 'Tratamiento Inyectable';
    } else if (tratamientoLower.includes('dental') || tratamientoLower.includes('diente') || 
               tratamientoLower.includes('muela') || tratamientoLower.includes('ortodoncia')) {
      return 'Tratamiento Dental';
    } else if (tratamientoLower.includes('imagen') || tratamientoLower.includes('rayos') || 
               tratamientoLower.includes('tomo') || tratamientoLower.includes('escáner')) {
      return 'Imagenología';
    } else if (tratamientoLower.includes('terap') || tratamientoLower.includes('rehab') || 
               tratamientoLower.includes('masaje') || tratamientoLower.includes('fisio')) {
      return 'Terapia';
    }
    
    return 'Otro Procedimiento';
  };

  // Definición de columnas para el DataGrid
  const columns = [
    { 
      field: 'documento_identidad', 
      headerName: 'DNI', 
      width: 90,
      valueGetter: (params: any) => {
        if (!params || !params.row) return '';
        return params.row.DNI || params.row.documento_identidad || '';
      },
    },
    { 
      field: 'nombre_completo', 
      headerName: 'Nombre Completo', 
      width: 190,
      valueGetter: (params: any) => {
        if (!params || !params.row) return '';
        if (params.row['Nombre(s)'] && params.row.Apellidos) {
          return `${params.row['Nombre(s)']} ${params.row.Apellidos}`;
        }
        return params.row.nombre_completo || '';
      },
      renderCell: (params: any) => {
        if (!params || !params.row) return null;
        const nombreCompleto = params.row['Nombre(s)'] && params.row.Apellidos 
          ? `${params.row['Nombre(s)']} ${params.row.Apellidos}`
          : params.row.nombre_completo || 'Sin nombre';
        
        const iniciales = nombreCompleto
          .split(' ')
          .map(n => n.charAt(0))
          .join('')
          .substring(0, 2)
          .toUpperCase();
          
        return (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar 
              sx={{ 
                width: 36, 
                height: 36, 
                backgroundColor: theme.palette.primary.main,
                marginRight: 1.2,
                fontSize: '0.95rem',
                fontWeight: 'bold',
                boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.25)}`
              }}
            >
              {iniciales}
            </Avatar>
            <Typography variant="body2" fontWeight={500}>
              {nombreCompleto}
            </Typography>
          </Box>
        );
      }
    },
    { 
      field: 'email', 
      headerName: 'Correo', 
      width: 170,
      valueGetter: (params: any) => {
        if (!params || !params.row) return '';
        return params.row.Correo || params.row.email || '';
      },
      renderCell: (params: any) => {
        if (!params || !params.row) return null;
        return (
          <Tooltip title={params.row.Correo || params.row.email || ''}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <EmailIcon sx={{ color: theme.palette.primary.main, fontSize: '1.1rem', mr: 1 }}/>
              <Typography variant="body2" sx={{ 
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: 120,
                fontWeight: 500
              }}>
                {params.row.Correo || params.row.email || ''}
              </Typography>
            </Box>
          </Tooltip>
        );
      }
    },
    {
      field: 'tratamiento_interes',
      headerName: 'Tratamiento',
      width: 155,
      valueGetter: (params: any) => {
        if (!params || !params.row) return '';
        return params.row['Tratamiento de Interés'] || '';
      },
      renderCell: (params: any) => {
        if (!params || !params.row) return null;
        const tratamiento = params.row['Tratamiento de Interés'] || 'Consulta general';
        return (
          <TratamientoChip 
            tratamiento={tratamiento} 
            getCategoryFromTreatment={getCategoryFromTreatment}
            getTreatmentColor={getTreatmentColor}
          />
        );
      }
    },
    {
      field: 'dia_cita',
      headerName: 'Fecha',
      width: 120,
      valueFormatter: (params: any) => {
        if (!params || !params.value) return '';
        try {
          return params.value ? format(parseISO(params.value), 'dd/MM/yyyy', { locale: es }) : '';
        } catch (error) {
          return params.value || '';
        }
      },
      renderCell: (params: any) => {
        if (!params || !params.row || !params.value) return null;
        try {
          const formattedDate = params.value ? format(parseISO(params.value), 'dd/MM/yyyy', { locale: es }) : '';
          return (
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              bgcolor: alpha(theme.palette.warning.light, 0.1),
              borderRadius: 1.5,
              px: 1,
              py: 0.5
            }}>
              <TodayIcon sx={{ color: theme.palette.warning.main, fontSize: '1.1rem', mr: 0.8 }}/>
              <Typography variant="body2" fontWeight={600}>
                {formattedDate}
              </Typography>
            </Box>
          );
        } catch (error) {
          return (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <TodayIcon sx={{ color: theme.palette.warning.main, fontSize: '1.1rem', mr: 0.8 }}/>
              <Typography variant="body2" fontWeight={500}>
                {params.value || ''}
              </Typography>
            </Box>
          );
        }
      }
    },
    {
      field: 'inicio_cita',
      headerName: 'Hora',
      width: 100,
      valueFormatter: (params: any) => {
        if (!params || !params.value) return '';
        try {
          if (params.value && params.value.includes('T')) {
            return format(parseISO(params.value), 'HH:mm', { locale: es });
          } else if (params.value && params.value.includes(':')) {
            return params.value;
          }
          return '';
        } catch (error) {
          return params.value || '';
        }
      },
      renderCell: (params: any) => {
        if (!params || !params.row || !params.value) return null;
        try {
          let formattedTime = '';
          if (params.value && params.value.includes('T')) {
            formattedTime = format(parseISO(params.value), 'HH:mm', { locale: es });
          } else if (params.value && params.value.includes(':')) {
            formattedTime = params.value;
          }
          
          return (
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center',
              bgcolor: alpha(theme.palette.info.light, 0.1),
              borderRadius: 1.5,
              px: 1,
              py: 0.5
            }}>
              <AccessTimeIcon sx={{ color: theme.palette.info.main, fontSize: '1.1rem', mr: 0.8 }}/>
              <Typography variant="body2" fontWeight={600}>
                {formattedTime}
              </Typography>
            </Box>
          );
        } catch (error) {
          return <Typography variant="body2">Error</Typography>;
        }
      }
    }
  ];

  // Función para eliminar una cita
  const handleDeleteAppointment = async () => {
    if (!appointmentToView) return;
    
    try {
      setLoading(true);
      await citasService.delete(appointmentToView.id);
      showNotification("Cita eliminada correctamente", "success");
      setConfirmDeleteOpen(false);
      setDetailsOpen(false);
      loadData(); // Recargar datos
    } catch (error) {
      console.error("Error al eliminar la cita:", error);
      showNotification("Error al eliminar la cita", "error");
    } finally {
      setLoading(false);
    }
  };

  // Función para editar una cita
  const handleEditAppointment = () => {
    if (!appointmentToView) return;
    
    // Crear una copia profunda del objeto para evitar problemas de referencia
    const appointmentCopy = JSON.parse(JSON.stringify(appointmentToView));
    
    // Extraer la hora correctamente, asegurando que siempre tengamos un formato válido
    let horaFormateada = '';
    try {
      if (appointmentCopy.inicio_cita) {
        // Si ya tiene formato HH:MM
        if (appointmentCopy.inicio_cita.includes(':')) {
          horaFormateada = appointmentCopy.inicio_cita.substring(0, 5); // Tomar solo HH:MM
        } 
        // Si tiene formato ISO (con T)
        else if (appointmentCopy.inicio_cita.includes('T')) {
          horaFormateada = appointmentCopy.inicio_cita.split('T')[1].substring(0, 5);
        }
      }
      
      // Si no se pudo extraer la hora, usar un valor por defecto
      if (!horaFormateada) {
        horaFormateada = '09:00';
        console.log("No se pudo extraer la hora, usando valor por defecto:", horaFormateada);
      }
    } catch (error) {
      console.error("Error al formatear la hora:", error);
      horaFormateada = '09:00';
    }
    
    console.log("Hora original:", appointmentCopy.inicio_cita);
    console.log("Hora formateada:", horaFormateada);
    
    // Formato correcto para los controles de fecha y hora
    let formattedData = {
      ...appointmentCopy,
      // Asegurar que tenemos los valores correctos para el formulario
      dia_cita: appointmentCopy.dia_cita || new Date().toISOString().split('T')[0],
      inicio_cita: horaFormateada,
      tratamiento_interes: appointmentCopy.tratamiento_interes || appointmentCopy["Tratamiento de Interés"] || '',
      estado: appointmentCopy.estado || 'pendiente',
    };
    
    setEditFormData(formattedData);
    setFormErrors({});
    setSelectedAppointment(appointmentToView);
    setDetailsOpen(false);
    setEditModalOpen(true);
  };
  
  // Función para manejar cambios en el formulario
  const handleFormChange = (field: string, value: any) => {
    setEditFormData((prev: any) => ({
      ...prev,
      [field]: value,
      // Si el campo tiene un nombre alternativo, actualizarlo también
      ...(field === "tratamiento_interes" ? { "Tratamiento de Interés": value } : {}),
    }));
    
    // Limpiar errores cuando el usuario corrige
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  // Validar formulario antes de enviar
  const validateForm = () => {
    const errors: {[key: string]: string} = {};
    
    if (!editFormData.dia_cita) {
      errors.dia_cita = "La fecha es requerida";
    }
    
    if (!editFormData.inicio_cita) {
      errors.inicio_cita = "La hora es requerida";
    } else {
      // Verificar que la hora tenga un formato válido (HH:MM)
      const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
      if (!timeRegex.test(editFormData.inicio_cita)) {
        errors.inicio_cita = "El formato de hora debe ser HH:MM";
      }
    }
    
    if (!editFormData.tratamiento_interes && !editFormData["Tratamiento de Interés"]) {
      errors.tratamiento_interes = "El tratamiento es requerido";
    }
    
    if (!editFormData.estado) {
      errors.estado = "El estado es requerido";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Función para actualizar cita
  const handleUpdateAppointment = async () => {
    if (!selectedAppointment || !editFormData) return;
    
    // Validar antes de enviar
    if (!validateForm()) {
      showNotification("Por favor complete todos los campos requeridos", "error");
      return;
    }
    
    try {
      setIsUpdating(true);
      
      // Obtener la fecha y hora seleccionadas
      const fechaStr = editFormData.dia_cita;
      const horaStr = editFormData.inicio_cita;
      
      console.log("Valores del formulario - Fecha:", fechaStr, "Hora:", horaStr);
      
      // Validar que tenemos los datos necesarios
      if (!fechaStr || !horaStr) {
        throw new Error("Fecha u hora no válidas");
      }
      
      // Asegurarnos que la fecha está en formato YYYY-MM-DD
      let fechaFormateada = fechaStr;
      if (fechaStr.includes('/')) {
        // Convertir de DD/MM/YYYY a YYYY-MM-DD si es necesario
        const partes = fechaStr.split('/');
        fechaFormateada = `${partes[2]}-${partes[1].padStart(2, '0')}-${partes[0].padStart(2, '0')}`;
      }
      
      // Asegurarnos que la hora está en formato HH:MM
      let horaFormateada = horaStr;
      if (horaStr.includes(' ')) {
        // Si tiene formato "HH:MM AM/PM", convertir a 24h
        horaFormateada = horaStr.split(' ')[0];
      }
      
      // Crear timestamp combinando fecha y hora
      // Formato: YYYY-MM-DDTHH:MM:00Z
      const fechaInicio = `${fechaFormateada}T${horaFormateada}:00`;
      
      // Crear objeto Date para validar y manipular la fecha
      const fechaObj = new Date(fechaInicio);
      if (!isValid(fechaObj)) {
        throw new Error(`Fecha u hora inválida: ${fechaInicio}`);
      }
      
      // Crear fecha de fin (1 hora después)
      const fechaFinObj = addHours(fechaObj, 1);
      
      // Formatear para Supabase en formato ISO 8601
      const inicioIso = fechaObj.toISOString();
      const finIso = fechaFinObj.toISOString();
      
      console.log("Fecha inicio (objeto):", fechaObj);
      console.log("Fecha inicio (ISO):", inicioIso);
      console.log("Fecha fin (ISO):", finIso);
      
      // Preparar datos para actualizar (solo campos que existen en la tabla)
      const updateData: any = {
        dia_cita: fechaFormateada, // Solo fecha en formato YYYY-MM-DD
        inicio_cita: inicioIso, // Fecha y hora en formato ISO
        fin_cita: finIso // Fecha y hora en formato ISO
      };
      
      // Añadir campos adicionales si existen
      if (editFormData.tratamiento_interes || editFormData["Tratamiento de Interés"]) {
        updateData["Tratamiento de Interés"] = editFormData.tratamiento_interes || editFormData["Tratamiento de Interés"];
      }
      
      // IMPORTANTE: Verificar primero si el campo estado existe en la tabla real
      // Solo intentar actualizar el campo estado si hay evidencia de que existe en la tabla
      // Comentamos esta parte para evitar el error
      // if (editFormData.estado) {
      //   updateData.estado = editFormData.estado;
      // }
      
      // Lo mismo con notas, verificar primero si este campo existe
      // if (editFormData.notas) {
      //   updateData.notas = editFormData.notas;
      // }
      
      console.log("Datos enviados a Supabase:", updateData);
      
      // Actualizar en Supabase
      const { data, error } = await supabase
        .from('citas_clinicas')
        .update(updateData)
        .eq('id', selectedAppointment.id)
        .select();
      
      if (error) {
        console.error("Error al actualizar cita:", error);
        throw new Error(`Error al actualizar la cita: ${error.message}`);
      }
      
      console.log("Respuesta de Supabase:", data);
      showNotification("Cita actualizada correctamente", "success");
      setEditModalOpen(false);
      loadData(); // Recargar datos
    } catch (error: any) {
      console.error("Error al actualizar la cita:", error);
      showNotification(error.message || "Error al actualizar la cita", "error");
    } finally {
      setIsUpdating(false);
    }
  };

  // Función para ver detalles del paciente
  const handleViewPatientDetails = async () => {
    if (!appointmentToView) return;
    
    try {
      // Mostrar estado de carga y abrir el modal inmediatamente
      setLoadingPatient(true);
      
      // Cerrar el diálogo de detalles de la cita
      setDetailsOpen(false);
      
      console.log("Cita seleccionada:", appointmentToView);
      
      // Crear un objeto básico con los datos que ya tenemos de la cita
      const basicPatientData = {
        id: appointmentToView.id || 'no-id',
        DNI: appointmentToView.DNI || 'No disponible',
        nombre: appointmentToView["Nombre(s)"] || '',
        apellido: appointmentToView.Apellidos || '',
        email: appointmentToView.Correo || '',
        telefono: appointmentToView.Telefono || appointmentToView.telefono || 'No disponible',
        direccion: 'No disponible',
        historial_medico: null,
        citas: [appointmentToView]
      };
      
      // Establecer datos básicos y mostrar el modal
      setPatientData(basicPatientData);
      setPatientDetailsOpen(true);
      
      // Intentar enriquecer los datos si es posible
      if (appointmentToView.DNI) {
        console.log("Consultando información adicional del paciente por DNI:", appointmentToView.DNI);
        
        try {
          // Buscar en Pacientes_Clinica
          const { data: patientData } = await supabase
            .from('Pacientes_Clinica')
            .select('*')
            .eq('DNI', appointmentToView.DNI)
            .maybeSingle();
            
          if (patientData) {
            console.log("Datos encontrados en Pacientes_Clinica:", patientData);
            setPatientData({
              ...patientData,
              citas: [appointmentToView]
            });
          }
        } catch (error) {
          console.error("Error al consultar Pacientes_Clinica:", error);
        }
        
        // Buscar historial de citas
        try {
          const { data: citasData } = await supabase
            .from('citas_clinicas')
            .select('*')
            .eq('DNI', appointmentToView.DNI)
            .order('dia_cita', { ascending: false });
            
          if (citasData && citasData.length > 0) {
            console.log(`Encontradas ${citasData.length} citas para el paciente`);
            // Actualizar el objeto de paciente con las citas encontradas
            setPatientData(prev => ({
              ...prev,
              citas: citasData
            }));
          }
        } catch (error) {
          console.error("Error al consultar historial de citas:", error);
        }
      }
    } catch (error) {
      console.error("Error general al cargar datos del paciente:", error);
      showNotification("Error al cargar datos del paciente", "error");
    } finally {
      setLoadingPatient(false);
    }
  };

  // 2. Handler para abrir modal desde el calendario
  const handleCalendarDateClick = (dateInfo) => {
    // Prellenar fecha y hora
    const dateObj = dateInfo.date;
    const fecha = dateObj.toISOString().slice(0, 10);
    const hora = dateObj.toTimeString().slice(0, 5);
    setCalendarCreateData({
      paciente: null,
      nombre: '',
      apellidos: '',
      dni: '',
      correo: '',
      tratamiento: '',
      dia_cita: fecha,
      inicio_cita: hora,
      duracion: 60,
    });
    setCalendarCreateError('');
    setOpenCalendarCreate(true);
  };

  // 3. Handler para buscar pacientes (autocomplete)
  const handleCalendarPatientSearch = async (search) => {
    if (!search || search.length < 2) return setCalendarPatientOptions([]);
    // Buscar por nombre, apellidos, DNI, correo
    const { data, error } = await supabase
      .from('Pacientes_Clinica')
      .select('*')
      .or(`Nombre(s).ilike.%${search}%,Apellidos.ilike.%${search}%,DNI.ilike.%${search}%,Correo.ilike.%${search}%`)
      .limit(10);
    if (error) return setCalendarPatientOptions([]);
    setCalendarPatientOptions(data || []);
  };

  // 4. Handler para seleccionar paciente
  const handleCalendarPatientSelect = (paciente) => {
    setCalendarCreateData(prev => ({
      ...prev,
      paciente,
      nombre: paciente["Nombre(s)"] || '',
      apellidos: paciente.Apellidos || '',
      dni: paciente.DNI || '',
      correo: paciente.Correo || '',
    }));
  };

  // 5. Handler para cambio de campos
  const handleCalendarCreateChange = (field, value) => {
    setCalendarCreateData(prev => ({ ...prev, [field]: value }));
  };

  // 6. Guardar cita
  const handleCalendarCreateSave = async () => {
    setCalendarCreateLoading(true);
    setCalendarCreateError('');
    try {
      const { paciente, nombre, apellidos, dni, correo, tratamiento, dia_cita, inicio_cita, duracion } = calendarCreateData;
      if (!nombre.trim() || !apellidos.trim()) {
        setCalendarCreateError('Nombre y apellidos son obligatorios');
        setCalendarCreateLoading(false);
        return;
      }
      // Si el paciente no existe, crear paciente primero
      let pacienteId = paciente ? paciente.id : null;
      if (!pacienteId) {
        // Crear paciente en Pacientes_Clinica
        const { data: newPac, error: newPacError } = await supabase
          .from('Pacientes_Clinica')
          .insert([{ "Nombre(s)": nombre, Apellidos: apellidos, DNI: dni, Correo: correo }])
          .select();
        if (newPacError || !newPac || !newPac[0]) {
          setCalendarCreateError('Error al crear paciente');
          setCalendarCreateLoading(false);
          return;
        }
        pacienteId = newPac[0].id;
      }
      // Formatear fecha y hora
      let fechaSQL = dia_cita;
      let horaSQL = inicio_cita.length === 5 ? `${inicio_cita}:00` : inicio_cita;
      let inicioCitaTimestamp = `${fechaSQL} ${horaSQL}`;
      // Calcular fin_cita
      const dateObj = new Date(`${fechaSQL}T${horaSQL}`);
      dateObj.setMinutes(dateObj.getMinutes() + (parseInt(duracion) || 60));
      const finCitaTimestamp = `${dateObj.getFullYear()}-${String(dateObj.getMonth()+1).padStart(2,'0')}-${String(dateObj.getDate()).padStart(2,'0')} ${String(dateObj.getHours()).padStart(2,'0')}:${String(dateObj.getMinutes()).padStart(2,'0')}:00`;
      // Insertar cita
      const insertData = {
        id: pacienteId || dni || correo || Math.random().toString(36).slice(2),
        "Nombre(s)": nombre,
        Apellidos: apellidos,
        DNI: dni,
        Correo: correo,
        "Tratamiento de Interés": tratamiento,
        dia_cita: fechaSQL,
        inicio_cita: inicioCitaTimestamp,
        fin_cita: finCitaTimestamp,
        recordatorio_enviado: 'false',
        historial: [],
      };
      const { error: citaError } = await supabase.from('citas_clinicas').insert([insertData]);
      if (citaError) {
        setCalendarCreateError('Error al crear cita: ' + citaError.message);
        setCalendarCreateLoading(false);
        return;
      }
      setOpenCalendarCreate(false);
      showNotification('Cita creada correctamente', 'success');
      loadData();
    } catch (err) {
      setCalendarCreateError('Error inesperado');
    } finally {
      setCalendarCreateLoading(false);
    }
  };

  // Función principal de renderizado
  return (
    <Box sx={{ position: 'relative', minHeight: '80vh' }}>
      {loading ? (
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <CircularProgress />
          <Typography variant="h6" mt={2}>Cargando citas...</Typography>
        </Card>
      ) : (
        <Card sx={{ boxShadow: theme.shadows[3], borderRadius: 3 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs 
              value={tabValue} 
              onChange={(event, newValue) => setTabValue(newValue)}
              sx={{ 
                '& .MuiTab-root': {
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'none',
                  color: theme.palette.text.secondary,
                  py: 3,
                  px: 4
                },
                '& .Mui-selected': {
                  color: theme.palette.primary.main,
                  fontWeight: 700
                },
                '& .MuiTabs-indicator': {
                  height: 3,
                  borderRadius: '3px 3px 0 0'
                }
              }}
            >
              <Tab 
                icon={<CalendarMonthIcon />} 
                iconPosition="start"
                label="Calendario" 
                sx={{ gap: 1 }}
              />
              <Tab 
                icon={<ViewListIcon />} 
                iconPosition="start"
                label="Lista" 
                sx={{ gap: 1 }}
              />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            {/* Vista de Calendario */}
            <Box p={2} sx={{ height: 'calc(100vh - 180px)' }}>
              {appointments && appointments.length > 0 ? (
                <>
                  {/* Leyenda de tipos de citas */}
                  <Box sx={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 1, 
                    mb: 2,
                    justifyContent: 'center',
                    p: 1,
                    borderRadius: 2,
                    bgcolor: alpha(theme.palette.background.paper, 0.6),
                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
                  }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mr: 1, alignSelf: 'center' }}>
                      Tipos de citas:
                    </Typography>
                    {['Consulta', 'Cirugía', 'Inyección', 'Dental', 'Imagenología', 'Terapia', 'Otro'].map((tipo) => {
                      const { backgroundColor } = getTreatmentColor(tipo);
                      return (
                        <Chip 
                          key={tipo} 
                          label={tipo} 
                          size="small"
                          sx={{ 
                            bgcolor: alpha(backgroundColor, 0.15),
                            color: backgroundColor,
                            border: `1px solid ${alpha(backgroundColor, 0.3)}`,
                            fontWeight: 500,
                            '& .MuiChip-label': {
                              px: 1
                            },
                            transition: 'all 0.2s'
                          }}
                        />
                      );
                    })}
                    <Chip 
                      label="Cancelada" 
                      size="small"
                      sx={{ 
                        bgcolor: alpha(theme.palette.error.light, 0.15),
                        color: theme.palette.error.main,
                        border: `1px solid ${alpha(theme.palette.error.main, 0.3)}`,
                        fontWeight: 500,
                        '& .MuiChip-label': {
                          px: 1
                        },
                        transition: 'all 0.2s'
                      }}
                    />
                  </Box>
                  
                  <FullCalendar
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    initialView="timeGridWeek"
                    headerToolbar={{
                      left: 'prev,next today',
                      center: 'title',
                      right: 'dayGridMonth,timeGridWeek,timeGridDay'
                    }}
                    events={appointments.map(cita => {
                      try {
                        // Nombre completo
                        const nombrePaciente = `${cita["Nombre(s)"] || ''} ${cita.Apellidos || ''}`.trim();
                        // Tratamiento
                        const tratamiento = cita["Tratamiento de Interés"] || '';
                        // Categoría y color
                        const categoryKey = getCategoryKey(tratamiento);
                        const bgColor = CATEGORIAS[categoryKey].color;
                        const borderColor = CATEGORIAS[categoryKey].color;
                        // Fechas y horas
                        const start = cita.inicio_cita;
                        const end = cita.fin_cita || cita.inicio_cita;
                        // Título
                        const title = `${nombrePaciente} - ${tratamiento}`;
                        return {
                          id: cita.id,
                          title,
                          start,
                          end,
                          backgroundColor: bgColor,
                          borderColor: borderColor,
                          textColor: '#fff',
                          description: tratamiento,
                          extendedProps: {
                            tratamiento,
                            paciente: nombrePaciente,
                            dni: cita.DNI || '',
                            email: cita.Correo || ''
                          }
                        };
                      } catch (error) {
                        console.error("Error procesando cita para calendario:", error, cita);
                        return {
                          id: cita.id || 'error-' + Math.random(),
                          title: 'Error: ' + (cita["Nombre(s)"] || 'Cita'),
                          start: new Date(),
                          backgroundColor: '#f56565',
                          borderColor: '#e53e3e'
                        };
                      }
                    })}
                    locale="es"
                    editable={false}
                    selectable={true}
                    selectMirror={true}
                    dayMaxEvents={5}
                    weekends={true}
                    height="100%"
                    timeZone="local"
                    dateClick={handleCalendarDateClick}
                    eventClick={info => {
                      try {
                        if (info.event.id) {
                          const appointment = appointments.find(a => a.id === info.event.id);
                          if (appointment) {
                            setAppointmentToView(appointment);
                            setDetailsOpen(true);
                          }
                        }
                      } catch (error) {
                        console.error("Error al hacer clic en evento:", error);
                        showNotification("Error al procesar el evento", "error");
                      }
                    }}
                    eventTimeFormat={{
                      hour: '2-digit',
                      minute: '2-digit',
                      meridiem: false,
                      hour12: false
                    }}
                    buttonText={{
                      today: 'Hoy',
                      month: 'Mes',
                      week: 'Semana',
                      day: 'Día',
                      list: 'Lista'
                    }}
                    slotLabelFormat={{
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false
                    }}
                    allDaySlot={false}
                    moreLinkText="más"
                    noEventsText="No hay citas para mostrar"
                    dayHeaderFormat={{
                      weekday: 'short',
                      day: 'numeric'
                    }}
                    slotMinTime="08:00:00"
                    slotMaxTime="20:00:00"
                    nowIndicator={true}
                    expandRows={true}
                    slotDuration="00:30:00"
                    slotLabelInterval="01:00:00"
                    snapDuration="00:15:00"
                    handleWindowResize={true}
                    firstDay={1}
                    businessHours={{
                      daysOfWeek: [1, 2, 3, 4, 5, 6], // Lunes a sábado
                      startTime: '08:00',
                      endTime: '20:00'
                    }}
                    eventContent={(eventInfo) => {
                      if (!eventInfo.event.title) {
                        return { html: '<div class="fc-event-title">Cargando...</div>' };
                      }
                      const tratamiento = eventInfo.event.extendedProps?.tratamiento || eventInfo.event.description || '';
                      const { backgroundColor, textColor } = getTreatmentColor(tratamiento);
                      const paciente = eventInfo.event.extendedProps?.paciente || eventInfo.event.title;
                      return {
                        html: `
                          <div style="
                            background: ${backgroundColor};
                            color: ${textColor};
                            border-radius: 12px;
                            box-shadow: 0 2px 8px rgba(0,0,0,0.08);
                            padding: 8px 14px;
                            font-weight: bold;
                            font-size: 1.05rem;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            min-height: 38px;
                            border: none;
                          ">
                            <div style="font-size: 0.98rem; margin-bottom: 2px;">${eventInfo.timeText}</div>
                            <div style="font-size: 1.08rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${paciente}</div>
                            <div style="font-size: 0.85rem; opacity: 0.85; margin-top: 1px; font-weight: 400; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${tratamiento}</div>
                          </div>
                        `
                      };
                    }}
                    viewDidMount={(info) => {
                      // Agregar una clase a los eventos para mejorar la interactividad
                      const calendarEl = info.el;
                      const eventEls = calendarEl.querySelectorAll('.fc-event');
                      
                      eventEls.forEach((eventEl: any) => {
                        eventEl.classList.add('fc-event-interactive');
                        
                        // Agregar un efecto hover
                        eventEl.style.transition = 'transform 0.2s, box-shadow 0.2s';
                        
                        eventEl.addEventListener('mouseenter', () => {
                          eventEl.style.transform = 'translateY(-2px)';
                          eventEl.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
                        });
                        
                        eventEl.addEventListener('mouseleave', () => {
                          eventEl.style.transform = 'translateY(0)';
                          eventEl.style.boxShadow = 'none';
                        });
                      });
                    }}
                  />
                </>
              ) : (
                <Card sx={{ p: 4, textAlign: 'center' }}>
                  <InfoIcon color="info" sx={{ fontSize: '3rem', mb: 2, opacity: 0.7 }} />
                  <Typography variant="h6" gutterBottom>No hay citas disponibles</Typography>
                  <Typography variant="body2" color="text.secondary" mb={3}>
                    No se encontraron citas en el sistema. Puedes crear una nueva cita usando el botón.
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{ mt: 2 }}
                  >
                    Nueva Cita
                  </Button>
                </Card>
              )}
            </Box>
          </TabPanel>
          
          <TabPanel value={tabValue} index={1}>
            {/* Vista de lista */}
            <Box p={3}>
              <Card
                sx={{
                  boxShadow: 'none',
                  borderRadius: 3,
                  p: 2
                }}
              >
                {appointments && (
                  <DataGrid
                    rows={appointments}
                    columns={columns}
                    loading={loading}
                    density="standard"
                    disableRowSelectionOnClick
                    onRowClick={(params) => {
                      // Función para manejar clic en una fila
                      console.log('Row clicked:', params.row);
                    }}
                    getRowId={(row) => {
                      return row && row.id ? row.id : `row-${Math.random()}`;
                    }}
                    sx={{
                      border: 'none',
                      '& .MuiDataGrid-main': {
                        p: 2
                      },
                      '& .MuiDataGrid-columnHeaders': {
                        backgroundColor: alpha(theme.palette.background.paper, 1),
                        borderRadius: '12px',
                        margin: '0 8px',
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                        my: 1,
                        '& .MuiDataGrid-columnHeaderTitle': {
                          fontWeight: 700,
                          color: theme.palette.text.primary,
                          fontSize: '0.9rem'
                        },
                        boxShadow: '0 2px 12px rgba(0,0,0,0.03)'
                      },
                      '& .MuiDataGrid-cell': {
                        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        cursor: 'pointer',
                        py: 2,
                        px: 1
                      },
                      '& .MuiDataGrid-row': {
                        mx: 1,
                        borderRadius: 2,
                        transition: 'all 0.3s ease',
                        backgroundColor: alpha(theme.palette.background.paper, 0.6)
                      },
                      '& .MuiDataGrid-row:hover': {
                        backgroundColor: alpha(theme.palette.primary.main, 0.05),
                        transform: 'translateY(-2px)',
                        boxShadow: `0 6px 16px ${alpha(theme.palette.common.black, 0.05)}`
                      },
                      '& .MuiDataGrid-row:nth-of-type(even)': {
                        backgroundColor: alpha(theme.palette.background.default, 0.4),
                      },
                      '& .MuiDataGrid-columnSeparator': {
                        display: 'none',
                      },
                      '& .MuiDataGrid-menuIcon': {
                        display: 'none',
                      },
                      '& .MuiDataGrid-footerContainer': {
                        borderTop: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                        backgroundColor: alpha(theme.palette.background.paper, 0.8),
                        borderRadius: '0 0 12px 12px'
                      },
                      '& .MuiTablePagination-root': {
                        color: theme.palette.text.secondary
                      },
                      '& .MuiDataGrid-virtualScroller': {
                        backgroundColor: 'transparent'
                      },
                      '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
                        outline: 'none'
                      },
                      '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within': {
                        outline: 'none'
                      }
                    }}
                    pageSizeOptions={[5, 10, 15, 20, 25]}
                    initialState={{
                      pagination: { paginationModel: { pageSize: 10 } },
                      sorting: {
                        sortModel: [{ field: 'dia_cita', sort: 'desc' }],
                      },
                    }}
                  />
                )}
              </Card>
            </Box>
          </TabPanel>
        </Card>
      )}

      {/* Modal de detalles de la cita */}
      <Dialog 
        open={detailsOpen} 
        onClose={() => setDetailsOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: 'hidden'
          }
        }}
      >
        {appointmentToView && (
          <>
            <Box
              sx={{ 
                position: 'relative',
                p: 2, 
                pb: 3, 
                background: 'linear-gradient(45deg, #16738D, #0E5A70)',
                color: 'white'
              }}
            >
              <IconButton
                onClick={() => setDetailsOpen(false)}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  color: 'white',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                <CloseIcon />
              </IconButton>
              
              <Typography variant="h5" fontWeight={700} gutterBottom>
                Detalles de la Cita
              </Typography>
              
              <Stack direction="row" spacing={1} alignItems="center">
                <EventIcon sx={{ fontSize: '1rem', opacity: 0.9 }} />
                <Typography variant="body2">
                  {appointmentToView.dia_cita ? format(parseISO(appointmentToView.dia_cita), 'EEEE, dd MMMM yyyy', { locale: es }) : 'Fecha no disponible'}
                </Typography>
                <AccessTimeIcon sx={{ fontSize: '1rem', opacity: 0.9, ml: 2 }} />
                <Typography variant="body2">
                  {appointmentToView.inicio_cita 
                    ? appointmentToView.inicio_cita.includes('T') 
                      ? format(parseISO(appointmentToView.inicio_cita), 'HH:mm', { locale: es }) 
                      : appointmentToView.inicio_cita
                    : 'Hora no disponible'}
                </Typography>
              </Stack>
            </Box>
            
            <DialogContent sx={{ py: 3 }}>
              <Grid container spacing={3}>
                {/* Columna de información del paciente */}
                <Grid item xs={12} md={6}>
                  <Card 
                    elevation={0} 
                    sx={{ 
                      p: 2, 
                      border: '1px solid', 
                      borderColor: 'divider',
                      borderRadius: 2,
                      height: '100%'
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar 
                        sx={{ 
                          bgcolor: '#16738D', 
                          mr: 2, 
                          width: 50, 
                          height: 50,
                          boxShadow: '0 3px 10px rgba(22, 115, 141, 0.25)'
                        }}
                      >
                        {`${appointmentToView["Nombre(s)"]?.charAt(0) || ''}${appointmentToView.Apellidos?.charAt(0) || ''}`}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                          {`${appointmentToView["Nombre(s)"] || ''} ${appointmentToView.Apellidos || ''}`}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Paciente
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ mt: 2 }}>
                      <Stack spacing={2}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <PermIdentityIcon sx={{ color: '#16738D', mr: 1.5, fontSize: '1.25rem' }} />
                          <Typography variant="body2" fontWeight={500}>DNI: {appointmentToView.DNI || 'No disponible'}</Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <EmailIcon sx={{ color: '#16738D', mr: 1.5, fontSize: '1.25rem' }} />
                          <Typography variant="body2" fontWeight={500}>Email: {appointmentToView.Correo || 'No disponible'}</Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <PhoneIcon sx={{ color: '#16738D', mr: 1.5, fontSize: '1.25rem' }} />
                          <Typography variant="body2" fontWeight={500}>Teléfono: {appointmentToView.Telefono || appointmentToView.telefono || 'No disponible'}</Typography>
                        </Box>
                      </Stack>
                    </Box>
                  </Card>
                </Grid>
                
                {/* Columna de información de la cita */}
                <Grid item xs={12} md={6}>
                  <Card 
                    elevation={0} 
                    sx={{ 
                      p: 2, 
                      border: '1px solid', 
                      borderColor: 'divider',
                      borderRadius: 2,
                      height: '100%'
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                      Información de la Cita
                    </Typography>
                    
                    <Stack spacing={2} sx={{ mt: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                        <MedicalServicesIcon sx={{ color: '#16738D', mr: 1.5, fontSize: '1.25rem', mt: 0.25 }} />
                        <Box>
                          <Typography variant="body2" fontWeight={600}>Tratamiento:</Typography>
                          <Typography variant="body2">
                            {appointmentToView["Tratamiento de Interés"] || 'Consulta general'}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <LocationOnIcon sx={{ color: '#16738D', mr: 1.5, fontSize: '1.25rem' }} />
                        <Box>
                          <Typography variant="body2" fontWeight={600}>Sede:</Typography>
                          <Typography variant="body2">
                            {appointmentToView.sede || 'Sede principal'}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                        <CommentIcon sx={{ color: '#16738D', mr: 1.5, fontSize: '1.25rem', mt: 0.25 }} />
                        <Box>
                          <Typography variant="body2" fontWeight={600}>Notas:</Typography>
                          <Typography variant="body2">
                            {appointmentToView.notas || appointmentToView.observaciones || 'Sin notas adicionales'}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <CheckCircleIcon sx={{ color: '#16738D', mr: 1.5, fontSize: '1.25rem' }} />
                        <Box>
                          <Typography variant="body2" fontWeight={600}>Estado:</Typography>
                          <Chip 
                            label={appointmentToView.estado || 'Pendiente'} 
                            size="small"
                            sx={{ 
                              bgcolor: appointmentToView.estado?.toLowerCase() === 'cancelada' 
                                ? alpha(theme.palette.error.main, 0.1) 
                                : appointmentToView.estado?.toLowerCase() === 'completada'
                                  ? alpha(theme.palette.success.main, 0.1)
                                  : alpha(theme.palette.warning.main, 0.1),
                              color: appointmentToView.estado?.toLowerCase() === 'cancelada' 
                                ? theme.palette.error.main 
                                : appointmentToView.estado?.toLowerCase() === 'completada'
                                  ? theme.palette.success.main
                                  : theme.palette.warning.main,
                              fontWeight: 600
                            }} 
                          />
                        </Box>
                      </Box>
                    </Stack>
                  </Card>
                </Grid>
              </Grid>
            </DialogContent>
            
            <Divider />
            
            <DialogActions sx={{ px: 3, py: 2 }}>
              <Button 
                variant="outlined"
                color="primary"
                startIcon={<EditIcon />}
                onClick={handleEditAppointment}
                sx={{
                  borderRadius: 2,
                  borderWidth: 1.5,
                  '&:hover': {
                    borderWidth: 1.5,
                  }
                }}
              >
                Editar Cita
              </Button>
              
              <Button 
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => setConfirmDeleteOpen(true)}
                sx={{
                  borderRadius: 2,
                  borderWidth: 1.5,
                  '&:hover': {
                    borderWidth: 1.5,
                  }
                }}
              >
                Eliminar
              </Button>
              
              <Box sx={{ flex: 1 }} />
              
              <Button 
                variant="contained"
                startIcon={<NavigateNextIcon />}
                endIcon={<OpenInNewIcon />}
                onClick={handleViewPatientDetails}
                sx={{
                  bgcolor: '#16738D',
                  borderRadius: 2,
                  boxShadow: '0 4px 10px rgba(22, 115, 141, 0.25)',
                  '&:hover': {
                    bgcolor: '#0E5A70',
                    boxShadow: '0 6px 15px rgba(22, 115, 141, 0.35)',
                  }
                }}
              >
                Ver Ficha del Paciente
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
      
      {/* Diálogo de confirmación de eliminación */}
      <Dialog
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 10px 35px rgba(0, 0, 0, 0.12)',
          }
        }}
      >
        <DialogTitle id="alert-dialog-title" sx={{ fontWeight: 600 }}>
          {"¿Eliminar esta cita?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Esta acción no se puede deshacer. La cita será eliminada permanentemente del sistema.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button 
            onClick={() => setConfirmDeleteOpen(false)} 
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleDeleteAppointment} 
            variant="contained" 
            color="error"
            autoFocus
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : <DeleteIcon />}
            sx={{ borderRadius: 2 }}
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal de edición de cita */}
      <Dialog 
        open={editModalOpen} 
        onClose={() => !isUpdating && setEditModalOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: 'hidden'
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(45deg, #16738D, #0E5A70)', 
          color: 'white',
          fontWeight: 600
        }}>
          Editar Cita
          <IconButton
            onClick={() => !isUpdating && setEditModalOpen(false)}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              color: 'white',
              '&:hover': {
                background: 'rgba(255, 255, 255, 0.1)'
              }
            }}
            disabled={isUpdating}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        
        <DialogContent sx={{ py: 3 }}>
          {editFormData && (
            <Box component="form" id="appointment-edit-form" sx={{ mt: 1 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Nombre del Paciente"
                    value={`${editFormData["Nombre(s)"] || ''} ${editFormData.Apellidos || ''}`}
                    disabled
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="primary" />
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Correo Electrónico"
                    value={editFormData.Correo || ''}
                    disabled
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon color="primary" />
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label="Fecha de la Cita"
                    type="date"
                    value={editFormData.dia_cita || ''}
                    onChange={(e) => handleFormChange('dia_cita', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EventIcon color="primary" />
                        </InputAdornment>
                      )
                    }}
                    error={!!formErrors.dia_cita}
                    helperText={formErrors.dia_cita}
                    required
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth error={!!formErrors.inicio_cita} required>
                    <InputLabel shrink>Hora de la Cita</InputLabel>
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
                      <AccessTimeIcon color="primary" sx={{ mr: 1 }} />
                      <Select
                        value={editFormData.inicio_cita ? editFormData.inicio_cita.split(':')[0] || '09' : '09'}
                        onChange={(e) => {
                          const horas = e.target.value;
                          const minutos = editFormData.inicio_cita ? editFormData.inicio_cita.split(':')[1] || '00' : '00';
                          const nuevaHora = `${horas}:${minutos}`;
                          console.log("Nueva hora (horas cambiadas):", nuevaHora);
                          handleFormChange('inicio_cita', nuevaHora);
                        }}
                        sx={{ minWidth: 80 }}
                      >
                        {Array.from({ length: 24 }, (_, i) => i).map((hora) => (
                          <MenuItem key={hora} value={hora.toString().padStart(2, '0')}>
                            {hora.toString().padStart(2, '0')}h
                          </MenuItem>
                        ))}
                      </Select>
                      <Typography variant="h6" sx={{ mx: 1 }}>:</Typography>
                      <Select
                        value={editFormData.inicio_cita ? editFormData.inicio_cita.split(':')[1] || '00' : '00'}
                        onChange={(e) => {
                          const minutos = e.target.value;
                          const horas = editFormData.inicio_cita ? editFormData.inicio_cita.split(':')[0] || '09' : '09';
                          const nuevaHora = `${horas}:${minutos}`;
                          console.log("Nueva hora (minutos cambiados):", nuevaHora);
                          handleFormChange('inicio_cita', nuevaHora);
                        }}
                        sx={{ minWidth: 80 }}
                      >
                        {['00', '15', '30', '45'].map((minuto) => (
                          <MenuItem key={minuto} value={minuto}>
                            {minuto}min
                          </MenuItem>
                        ))}
                      </Select>
                    </Box>
                    {formErrors.inicio_cita && (
                      <FormHelperText>{formErrors.inicio_cita}</FormHelperText>
                    )}
                    {!formErrors.inicio_cita && (
                      <FormHelperText>Seleccione hora y minutos (formato 24h)</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth error={!!formErrors.tratamiento_interes} required>
                    <InputLabel>Tipo de Tratamiento</InputLabel>
                    <Select
                      value={editFormData.tratamiento_interes || editFormData["Tratamiento de Interés"] || ''}
                      onChange={(e) => handleFormChange('tratamiento_interes', e.target.value)}
                      startAdornment={
                        <InputAdornment position="start">
                          <MedicalServicesIcon color="primary" />
                        </InputAdornment>
                      }
                    >
                      {treatments && treatments.length > 0 ? (
                        treatments.map((treatment, index) => (
                          <MenuItem key={index} value={treatment.Tratamiento || ''}>
                            {treatment.Tratamiento}
                          </MenuItem>
                        ))
                      ) : (
                        <MenuItem value="Consulta general">Consulta general</MenuItem>
                      )}
                    </Select>
                    {formErrors.tratamiento_interes && (
                      <FormHelperText>{formErrors.tratamiento_interes}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth error={!!formErrors.estado} required>
                    <InputLabel>Estado de la Cita</InputLabel>
                    <Select
                      value={editFormData.estado || ''}
                      onChange={(e) => handleFormChange('estado', e.target.value)}
                      startAdornment={
                        <InputAdornment position="start">
                          <CheckCircleIcon color="primary" />
                        </InputAdornment>
                      }
                    >
                      <MenuItem value="pendiente">Pendiente</MenuItem>
                      <MenuItem value="confirmada">Confirmada</MenuItem>
                      <MenuItem value="completada">Completada</MenuItem>
                      <MenuItem value="cancelada">Cancelada</MenuItem>
                    </Select>
                    {formErrors.estado && (
                      <FormHelperText>{formErrors.estado}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Notas o Comentarios"
                    multiline
                    rows={4}
                    value={editFormData.notas || ''}
                    onChange={(e) => handleFormChange('notas', e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}>
                          <CommentIcon color="primary" />
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>
              </Grid>
            </Box>
          )}
          
          {isUpdating && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <CircularProgress size={40} />
            </Box>
          )}
        </DialogContent>
        
        <DialogActions sx={{ px: 3, py: 2, justifyContent: 'space-between' }}>
          <Button 
            variant="outlined"
            color="inherit"
            onClick={() => setEditModalOpen(false)}
            startIcon={<CancelIcon />}
            sx={{ borderRadius: 2 }}
            disabled={isUpdating}
          >
            Cancelar
          </Button>
          
          <Button 
            variant="contained"
            color="primary"
            onClick={handleUpdateAppointment}
            disabled={isUpdating}
            startIcon={isUpdating ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
            sx={{ 
              borderRadius: 2,
              bgcolor: '#16738D',
              '&:hover': {
                bgcolor: '#0E5A70'
              }
            }}
          >
            {isUpdating ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal de detalles del paciente - versión simplificada */}
      <Dialog
        open={patientDetailsOpen}
        onClose={() => setPatientDetailsOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3
          }
        }}
      >
        {loadingPatient ? (
          <Box sx={{ p: 5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CircularProgress />
            <Typography variant="h6" sx={{ mt: 2 }}>Cargando información del paciente...</Typography>
          </Box>
        ) : patientData ? (
          <>
            <DialogTitle sx={{ 
              background: 'linear-gradient(45deg, #16738D, #0E5A70)', 
              color: 'white',
              fontWeight: 600,
              position: 'relative',
              pb: 3
            }}>
              <IconButton
                onClick={() => setPatientDetailsOpen(false)}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  color: 'white',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                <CloseIcon />
              </IconButton>
              
              <Typography variant="h5" fontWeight={700}>
                Ficha del Paciente
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                <Avatar sx={{ 
                  bgcolor: alpha('#ffffff', 0.2), 
                  color: 'white',
                  width: 50, 
                  height: 50,
                  mr: 2,
                  fontSize: '1.3rem',
                  fontWeight: 'bold'
                }}>
                  {(patientData.nombre?.charAt(0) || patientData["Nombre(s)"]?.charAt(0) || 'P').toUpperCase()}
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {patientData.nombre || patientData["Nombre(s)"] || ''} {patientData.apellido || patientData.Apellidos || ''}
                  </Typography>
                  <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                    <PermIdentityIcon sx={{ fontSize: '0.9rem', mr: 0.5, opacity: 0.8 }} />
                    DNI: {patientData.DNI || 'No disponible'}
                  </Typography>
                </Box>
              </Box>
            </DialogTitle>
            
            <DialogContent sx={{ py: 3 }}>
              <Grid container spacing={2}>
                {/* Información personal */}
                <Grid item xs={12} md={6}>
                  <Card sx={{ p: 2, boxShadow: 'none', border: `1px solid ${alpha(theme.palette.divider, 0.8)}` }}>
                    <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                      <PersonIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
                      Información Personal
                    </Typography>
                    
                    <List dense disablePadding>
                      <ListItem>
                        <ListItemIcon>
                          <EmailIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Correo Electrónico" 
                          secondary={patientData.email || patientData.Correo || 'No disponible'} 
                        />
                      </ListItem>
                      
                      <ListItem>
                        <ListItemIcon>
                          <PhoneIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Teléfono" 
                          secondary={patientData.telefono || patientData.Telefono || 'No disponible'} 
                        />
                      </ListItem>
                      
                      <ListItem>
                        <ListItemIcon>
                          <LocationOnIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Dirección" 
                          secondary={patientData.direccion || patientData.Direccion || 'No disponible'} 
                        />
                      </ListItem>
                    </List>
                  </Card>
                </Grid>
                
                {/* Historial de citas */}
                <Grid item xs={12} md={6}>
                  <Card sx={{ p: 2, boxShadow: 'none', border: `1px solid ${alpha(theme.palette.divider, 0.8)}` }}>
                    <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <EventIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
                        Historial de Citas
                      </Box>
                      
                      {patientData.citas && (
                        <Chip 
                          label={patientData.citas.length} 
                          size="small" 
                          sx={{ 
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                            fontWeight: 600
                          }} 
                        />
                      )}
                    </Typography>
                    
                    {patientData.citas && patientData.citas.length > 0 ? (
                      <List sx={{ maxHeight: 250, overflow: 'auto' }} dense>
                        {patientData.citas.map((cita, index) => {
                          if (!cita) return null;
                          
                          // Formato simplificado de fecha
                          let fecha = 'Fecha no disponible';
                          try {
                            if (cita.dia_cita) {
                              fecha = format(new Date(cita.dia_cita), 'dd/MM/yyyy');
                            }
                          } catch (error) {}
                          
                          // Tratamiento
                          const tratamiento = cita["Tratamiento de Interés"] || 'Consulta';
                          const categoria = getCategoryFromTreatment(tratamiento);
                          
                          // Estado
                          const estado = cita.estado || 'pendiente';
                          
                          return (
                            <ListItem 
                              key={index}
                              sx={{ 
                                mb: 1, 
                                bgcolor: alpha(theme.palette.background.default, 0.5),
                                borderRadius: 1,
                                border: `1px solid ${alpha(theme.palette.divider, 0.3)}`
                              }}
                            >
                              <ListItemIcon>
                                <LocalHospitalIcon color="primary" />
                              </ListItemIcon>
                              <ListItemText
                                primary={
                                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2" fontWeight={600}>
                                      {tratamiento}
                                    </Typography>
                                    <Typography variant="caption">{fecha}</Typography>
                                  </Box>
                                }
                                secondary={
                                  <Box>
                                    <Typography variant="caption" color="text.secondary">
                                      Estado: {estado}
                                    </Typography>
                                  </Box>
                                }
                              />
                            </ListItem>
                          );
                        })}
                      </List>
                    ) : (
                      <Box sx={{ p: 2, textAlign: 'center' }}>
                        <InfoIcon color="info" sx={{ opacity: 0.7 }} />
                        <Typography variant="body2" color="text.secondary">
                          No se encontraron citas para este paciente
                        </Typography>
                      </Box>
                    )}
                  </Card>
                </Grid>
                
                {/* Historial médico */}
                <Grid item xs={12}>
                  <Card sx={{ p: 2, boxShadow: 'none', border: `1px solid ${alpha(theme.palette.divider, 0.8)}` }}>
                    <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                      <LocalHospitalIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
                      Historial Médico
                    </Typography>
                    
                    {patientData.historial_medico ? (
                      <Box sx={{ bgcolor: alpha(theme.palette.background.default, 0.5), p: 2, borderRadius: 1 }}>
                        <Typography variant="body2">
                          {typeof patientData.historial_medico === 'string' 
                            ? patientData.historial_medico 
                            : JSON.stringify(patientData.historial_medico, null, 2)}
                        </Typography>
                      </Box>
                    ) : (
                      <Box sx={{ p: 2, textAlign: 'center' }}>
                        <InfoIcon color="info" sx={{ opacity: 0.7 }} />
                        <Typography variant="body2" color="text.secondary">
                          No hay información de historial médico disponible
                        </Typography>
                        <Button 
                          variant="outlined" 
                          size="small" 
                          startIcon={<AddIcon />}
                          sx={{ mt: 1 }}
                        >
                          Añadir Historial
                        </Button>
                      </Box>
                    )}
                  </Card>
                </Grid>
              </Grid>
            </DialogContent>
            
            <DialogActions sx={{ px: 3, py: 2 }}>
              <Button
                variant="outlined"
                onClick={() => setPatientDetailsOpen(false)}
              >
                Cerrar
              </Button>
              <Box sx={{ flex: 1 }} />
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                sx={{ 
                  bgcolor: '#16738D',
                  '&:hover': {
                    bgcolor: '#0E5A70'
                  }
                }}
              >
                Editar Paciente
              </Button>
            </DialogActions>
          </>
        ) : (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <InfoIcon color="error" sx={{ fontSize: 40, mb: 2 }} />
            <Typography variant="h6" gutterBottom>No se pudo cargar la información</Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Hubo un problema al intentar obtener los datos del paciente.
            </Typography>
            <Button 
              variant="outlined" 
              onClick={() => setPatientDetailsOpen(false)}
            >
              Cerrar
            </Button>
          </Box>
        )}
      </Dialog>

      <NotificationAlert
        open={notification.open}
        message={notification.message}
        severity={notification.severity}
        onClose={hideNotification}
      />

      {/* Botón flotante para nueva cita */}
      <Fab
        color="primary"
        aria-label="Agregar cita"
        sx={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1200 }}
        onClick={() => setOpenNewAppointment(true)}
      >
        <AddIcon />
      </Fab>

      {/* Formulario de nueva cita */}
      <Dialog open={openNewAppointment} onClose={() => setOpenNewAppointment(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Nueva Cita</DialogTitle>
        <DialogContent>
          <AppointmentForm onClose={() => setOpenNewAppointment(false)} />
        </DialogContent>
      </Dialog>

      {/* Agrega el modal de creación de cita: */}
      <Dialog open={openCalendarCreate} onClose={() => setOpenCalendarCreate(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Nueva Cita</DialogTitle>
        <DialogContent>
          <Box mb={2}>
            <Autocomplete
              options={calendarPatientOptions}
              getOptionLabel={opt => `${opt["Nombre(s)"] || ''} ${opt.Apellidos || ''} (${opt.DNI || ''})`}
              onInputChange={(_e, value) => handleCalendarPatientSearch(value)}
              onChange={(_e, value) => handleCalendarPatientSelect(value)}
              renderInput={params => <TextField {...params} label="Buscar paciente (opcional)" variant="outlined" />}
              value={calendarCreateData.paciente}
              isOptionEqualToValue={(opt, val) => opt.id === val.id}
              fullWidth
              clearOnBlur={false}
              blurOnSelect={false}
            />
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField label="Nombre(s)" fullWidth value={calendarCreateData.nombre} onChange={e => handleCalendarCreateChange('nombre', e.target.value)} margin="normal" required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Apellidos" fullWidth value={calendarCreateData.apellidos} onChange={e => handleCalendarCreateChange('apellidos', e.target.value)} margin="normal" required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="DNI" fullWidth value={calendarCreateData.dni} onChange={e => handleCalendarCreateChange('dni', e.target.value)} margin="normal" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Correo" fullWidth value={calendarCreateData.correo} onChange={e => handleCalendarCreateChange('correo', e.target.value)} margin="normal" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Tratamiento de Interés</InputLabel>
                <Select value={calendarCreateData.tratamiento} label="Tratamiento de Interés" onChange={e => handleCalendarCreateChange('tratamiento', e.target.value)}>
                  {treatments.map(opt => (
                    <MenuItem key={opt.Tratamiento} value={opt.Tratamiento}>{opt.Tratamiento}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Fecha de Cita" type="date" fullWidth value={calendarCreateData.dia_cita} onChange={e => handleCalendarCreateChange('dia_cita', e.target.value)} margin="normal" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Hora de Cita" type="time" fullWidth value={calendarCreateData.inicio_cita} onChange={e => handleCalendarCreateChange('inicio_cita', e.target.value)} margin="normal" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Duración (minutos)" type="number" fullWidth value={calendarCreateData.duracion} onChange={e => handleCalendarCreateChange('duracion', e.target.value)} margin="normal" inputProps={{ min: 1, max: 480 }} />
            </Grid>
          </Grid>
          {calendarCreateError && <Typography color="error" sx={{ mt: 2 }}>{calendarCreateError}</Typography>}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenCalendarCreate(false)} variant="outlined">Cancelar</Button>
          <Button onClick={handleCalendarCreateSave} variant="contained" color="primary" disabled={calendarCreateLoading}>{calendarCreateLoading ? 'Guardando...' : 'Guardar'}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}; 