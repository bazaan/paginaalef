import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Box,
  Button,
  Typography,
  Paper,
  CircularProgress,
  useTheme,
  Avatar,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  InputAdornment,
  Grid,
  Divider,
  alpha,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Tooltip,
  Snackbar,
  Alert,
  TextareaAutosize,
  Tabs,
  Tab,
  Menu,
  ListItemIcon,
  ListItemText,
  Popover,
  Autocomplete
} from '@mui/material';
import { 
  Timeline, 
  TimelineItem, 
  TimelineSeparator, 
  TimelineConnector, 
  TimelineContent, 
  TimelineDot, 
  TimelineOppositeContent 
} from '@mui/lab';
import { supabase } from '../../config/supabase';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BadgeIcon from '@mui/icons-material/Badge';
import HomeIcon from '@mui/icons-material/Home';
import RefreshIcon from '@mui/icons-material/Refresh';
import SortIcon from '@mui/icons-material/Sort';
import EventIcon from '@mui/icons-material/Event';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LabelIcon from '@mui/icons-material/Label';
import NumbersIcon from '@mui/icons-material/Numbers';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ContactsIcon from '@mui/icons-material/Contacts';
import SaveIcon from '@mui/icons-material/Save';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import HistoryIcon from '@mui/icons-material/History';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import { format, parseISO, isValid, isBefore, startOfToday, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import TitleIcon from '@mui/icons-material/Title';
import ImageIcon from '@mui/icons-material/Image';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import { v4 as uuidv4 } from 'uuid';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import DescriptionIcon from '@mui/icons-material/Description';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import GetAppIcon from '@mui/icons-material/GetApp';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import SearchIcon from '@mui/icons-material/Search';
import { tratamientosService } from '../../services/databaseService';

// Interfaz TabPanel para pestañas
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
      id={`patient-tabpanel-${index}`}
      aria-labelledby={`patient-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

interface HistorialEntry {
  title: string;
  date: string;
  content: string;
  file?: string;
  fileName?: string;
  fileType?: string;
  image?: string;
  link?: string;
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

function getCategoryKey(tratamiento) {
  if (!tratamiento) return 'default';
  const t = tratamiento.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  if (t.includes('cirug')) return 'cirugia';
  if (t.includes('inyecc')) return 'inyeccion';
  if (t.includes('consult')) return 'consulta';
  if (t.includes('terap')) return 'terapia';
  if (t.includes('laborat')) return 'laboratorio';
  if (t.includes('imagen')) return 'imagenologia';
  if (t.includes('dental')) return 'dental';
  return 'default';
}

// PALETA ALEF COMPANY
const ALEF_COLORS = {
  light: '#70b3d4',
  dark: '#0b3fa0',
  medium: '#2d76d8',
  vibrant: '#3884e4',
};

// Utilidad para crear un Date local a partir de fecha y hora (sin UTC)
function makeLocalDate(dateStr: string, timeStr: string) {
  // dateStr: 'YYYY-MM-DD', timeStr: 'HH:mm:ss'
  const [y, m, d] = dateStr.split('-').map(Number);
  const [hh, mm, ss] = timeStr.split(':').map(Number);
  return new Date(y, m - 1, d, hh, mm, ss || 0);
}

export const Patients: React.FC = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<'all' | 'past' | 'upcoming'>('all');
  const [sortField, setSortField] = useState<string>('inicio_cita');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [retryCount, setRetryCount] = useState(0);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'error' | 'info' | 'success' | 'warning'>('info');
  const [historialText, setHistorialText] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [historialEntries, setHistorialEntries] = useState<Array<HistorialEntry>>([]);
  const [newHistorialTitle, setNewHistorialTitle] = useState('');
  const [newHistorialContent, setNewHistorialContent] = useState('');
  const [newHistorialLink, setNewHistorialLink] = useState('');
  const [expandedEntry, setExpandedEntry] = useState<number | null>(null);
  const [checkingBucket, setCheckingBucket] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedActionAppointment, setSelectedActionAppointment] = useState<any | null>(null);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmEditOpen, setConfirmEditOpen] = useState(false);
  const [editFormData, setEditFormData] = useState<any>({});
  const [searchTerm, setSearchTerm] = useState('');
  // Estado para el modal de nuevo paciente
  const [addPatientOpen, setAddPatientOpen] = useState(false);
  const [newPatientData, setNewPatientData] = useState({
    nombre: '',
    apellidos: '',
    dni: '',
    correo: '',
    telefono: '',
    tratamiento: '',
    dia_cita: '',
    inicio_cita: '',
    duracion: 60, // minutos por defecto
  });
  const [addingPatient, setAddingPatient] = useState(false);
  const [treatmentOptions, setTreatmentOptions] = useState<{label: string, value: string}[]>([]);
  const testMenuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    tratamientosService.getAll().then(tratamientos => {
      setTreatmentOptions(tratamientos.map(t => ({ label: t.Tratamiento, value: t.Tratamiento })));
    });
  }, []);

  const handleOpenAddPatient = () => {
    setNewPatientData({
      nombre: '',
      apellidos: '',
      dni: '',
      correo: '',
      telefono: '',
      tratamiento: '',
      dia_cita: '',
      inicio_cita: '',
      duracion: 60, // minutos por defecto
    });
    setAddPatientOpen(true);
  };
  const handleCloseAddPatient = () => {
    setAddPatientOpen(false);
  };
  const handleNewPatientChange = (field: string, value: string) => {
    setNewPatientData(prev => ({ ...prev, [field]: value }));
  };
  const handleAddPatient = async () => {
    if (!newPatientData.nombre.trim() || !newPatientData.apellidos.trim()) {
      showSnackbar('Nombre y apellidos son obligatorios', 'warning');
      return;
    }
    setAddingPatient(true);
    try {
      const { nombre, apellidos, dni, correo, tratamiento, dia_cita, inicio_cita } = newPatientData;
      // Formatear fecha a YYYY-MM-DD robusto
      let fechaSQL = '';
      if (dia_cita) {
        // Si es YYYY-MM-DD, usar tal cual
        if (/^\d{4}-\d{2}-\d{2}$/.test(dia_cita)) {
          fechaSQL = dia_cita;
        } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(dia_cita)) {
          // Si es DD/MM/YYYY
          const [d, m, y] = dia_cita.split('/');
          fechaSQL = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
        } else {
          fechaSQL = dia_cita;
        }
      }
      // Formatear hora a HH:mm:ss
      let horaSQL = '';
      if (inicio_cita) {
        // Si ya tiene segundos, usar tal cual
        if (/^\d{2}:\d{2}:\d{2}$/.test(inicio_cita)) {
          horaSQL = inicio_cita;
        } else if (/^\d{2}:\d{2}$/.test(inicio_cita)) {
          horaSQL = `${inicio_cita}:00`;
        } else {
          // Intentar extraer solo la hora y minutos
          const match = inicio_cita.match(/(\d{1,2}):(\d{2})/);
          if (match) {
            horaSQL = `${match[1].padStart(2, '0')}:${match[2]}:00`;
          } else {
            horaSQL = '00:00:00';
          }
        }
      }
      // Combinar fecha y hora para el timestamp
      let inicioCitaTimestamp = '';
      if (fechaSQL && horaSQL) {
        inicioCitaTimestamp = `${fechaSQL} ${horaSQL}`;
      } else if (fechaSQL) {
        inicioCitaTimestamp = `${fechaSQL} 00:00:00`;
      }
      // Calcular fin_cita según duración
      let finCitaTimestamp = inicioCitaTimestamp;
      const duracionMin = parseInt(newPatientData.duracion) || 60;
      if (inicioCitaTimestamp) {
        const dateObj = new Date(inicioCitaTimestamp.replace(' ', 'T'));
        dateObj.setMinutes(dateObj.getMinutes() + duracionMin);
        finCitaTimestamp = dateObj.toISOString().replace('T', ' ').substring(0, 19);
      }
      // Serializar historial como array vacío (no string)
      const insertData = {
        id: newPatientData.telefono,
        "Nombre(s)": nombre,
        "Apellidos": apellidos,
        DNI: dni,
        Correo: correo,
        "Tratamiento de Interés": tratamiento,
        dia_cita: fechaSQL,
        inicio_cita: inicioCitaTimestamp,
        fin_cita: finCitaTimestamp,
        recordatorio_enviado: 'false',
        historial: [], // array real para Supabase
      };
      // No enviar 'id' en el insert
      const { error } = await supabase.from('citas_clinicas').insert([insertData]);
      if (error) {
        showSnackbar(`Error al agregar paciente: ${error.message}`, 'error');
      } else {
        showSnackbar('Paciente agregado correctamente', 'success');
        setAddPatientOpen(false);
        loadAppointments();
      }
    } catch (err: any) {
      showSnackbar(`Error: ${err.message}`, 'error');
    } finally {
      setAddingPatient(false);
    }
  };
  
  // Cargar datos básicos
  useEffect(() => {
    loadAppointments();
  }, [retryCount]);

  const showSnackbar = (message: string, severity: 'error' | 'info' | 'success' | 'warning') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const processHistorial = (historialData) => {
    try {
      let historialArray = [];
      if (typeof historialData === 'string') {
        try {
          const parsed = JSON.parse(historialData);
          if (Array.isArray(parsed)) {
            historialArray = parsed;
          } else {
            historialArray = [parsed];
          }
        } catch (e) {
          historialArray = [{
            title: 'Entrada',
            date: new Date().toISOString(),
            content: historialData
          }];
        }
      } else if (Array.isArray(historialData)) {
        historialArray = historialData;
      } else if (historialData === null) {
        historialArray = [];
      } else {
        // Otro tipo, convertirlo a una entrada
        historialArray = [{
          title: 'Entrada',
          date: new Date().toISOString(),
          content: JSON.stringify(historialData)
        }];
      }
      
      // Procesar cada entrada para asegurar el formato correcto
      return historialArray.map((entry, index) => {
        // Extraer valores básicos con manejo de tipos
        const processEntry = (item) => {
          if (typeof item === 'string') {
            try {
              return JSON.parse(item);
            } catch (e) {
              return {
                title: `Entrada ${index + 1}`,
                date: new Date().toISOString(),
                content: item
              };
            }
          } else if (typeof item === 'object' && item !== null) {
            return item;
          } else {
            return {
              title: `Entrada ${index + 1}`,
              date: new Date().toISOString(),
              content: String(item || '')
            };
          }
        };
        
        const processedEntry = processEntry(entry);
        
        // Extraer y limpiar los campos
        let title = typeof processedEntry.title === 'string' ? 
                   processedEntry.title.trim() : `Entrada ${index + 1}`;
                   
        let content = typeof processedEntry.content === 'string' ?
                     processedEntry.content.trim() : '';
                     
        let date = typeof processedEntry.date === 'string' ?
                  processedEntry.date : new Date().toISOString();
        
        // Manejar tanto el campo antiguo 'image' como el nuevo 'file'         
        let file = processedEntry.file || processedEntry.image || undefined;
        let fileName = processedEntry.fileName || 'archivo.dat';
        let fileType = processedEntry.fileType || 'application/octet-stream';
        
        // Si tiene imagen pero no tiene tipo de archivo, asumir que es una imagen
        if (processedEntry.image && !processedEntry.fileType) {
          fileType = 'image/jpeg';
          fileName = 'imagen.jpg';
        }
        
        // Si el título o contenido parecen contener JSON, extraer el valor interno
        if (title.includes('{"title":')) {
          try {
            const parsed = JSON.parse(title);
            title = parsed.title || `Entrada ${index + 1}`;
          } catch (e) { /* usar original */ }
        }
        
        if (content.includes('{"content":')) {
          try {
            const parsed = JSON.parse(content);
            content = parsed.content || '';
          } catch (e) { /* usar original */ }
        }
        
        // Crear entrada limpia
        const cleanEntry: HistorialEntry = {
          title: title || `Entrada ${index + 1}`,
          date: date,
          content: content
        };
        
        // Añadir campos de archivo solo si hay un archivo
        if (file) {
          cleanEntry.file = file;
          cleanEntry.fileName = fileName;
          cleanEntry.fileType = fileType;
        }
        
        // Mantener compatibilidad con el campo antiguo 'image' si existe
        if (processedEntry.image && !cleanEntry.file) {
          cleanEntry.image = processedEntry.image;
        }
        
        return cleanEntry;
      });
    } catch (err) {
      console.error('Error procesando historial:', err);
      return [];
    }
  };

  const loadAppointments = async () => {
    try {
      setLoading(true);
      console.log('Cargando datos de citas...');
      
      // Verificar conexión a Supabase
      const { data: connectionTest, error: connectionError } = await supabase.from('citas_clinicas').select('id').limit(1);
      
      if (connectionError) {
        console.error('Error de conexión a Supabase:', connectionError);
        setError(`Error de conexión: ${connectionError.message}`);
        return;
      }
      
      // Obtener todas las citas
      const { data, error } = await supabase
        .from('citas_clinicas')
        .select('*');
      
      console.log('Datos recibidos de Supabase (CRUDOS):', data);
      
      if (error) {
        console.error('Error de Supabase:', error);
        setError(error.message);
        // Quitar showSnackbar(`Error al cargar citas: ${error.message}`, 'error');
        // Solo mostrar en consola
        // ... existing code ...
      } else if (!data || data.length === 0) {
        console.log('No se recibieron citas de la base de datos');
        setAppointments([]);
        // Quitar showSnackbar('No hay citas registradas en la base de datos', 'info');
      } else {
        console.log('Primera cita (CRUDA):', data[0]);
        
        // Procesar citas
        const processedAppointments = data
          .filter(Boolean)
          .map(appointment => {
            try {
              // Asegurar que todos los campos estén en el formato esperado
              const processedAppointment = {
                ...appointment,
                // Asegurar que las fechas son válidas
                inicio_cita: appointment.inicio_cita || '',
                fin_cita: appointment.fin_cita || '',
                dia_cita: appointment.dia_cita || '',
              };
              
              // Procesar el historial según su formato actual
              if (appointment.historial) {
                console.log(`Historial de cita ${appointment.id}:`, appointment.historial);
                processedAppointment.historial = processHistorial(appointment.historial);
              } else {
                // Si no hay historial, establecerlo como array vacío
                processedAppointment.historial = [];
              }
              
              return processedAppointment;
            } catch (err) {
              console.error(`Error procesando cita ${appointment.id}:`, err);
              return appointment; // Devolver sin procesar en caso de error
            }
          });
        
        setAppointments(processedAppointments);
        console.log('Citas procesadas:', processedAppointments);
        if (retryCount > 0) {
          showSnackbar('Datos cargados correctamente después de reintento', 'success');
        }
      }
    } catch (err: any) {
      console.error('Error en loadAppointments:', err);
      setError(`Error inesperado: ${err.message}`);
      // Quitar showSnackbar(`Error: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Ordenar citas basados en el campo seleccionado
  const sortedAppointments = useMemo(() => {
    if (appointments.length === 0) return [];
    
    // Filtrar por modo de visualización (todas, pasadas, futuras)
    let filtered = [...appointments];
    const today = startOfToday();
    
    if (viewMode === 'past') {
      filtered = filtered.filter(appointment => {
        const appointmentDate = parseISO(appointment.dia_cita);
        return isValid(appointmentDate) && isBefore(appointmentDate, today);
      });
    } else if (viewMode === 'upcoming') {
      filtered = filtered.filter(appointment => {
        const appointmentDate = parseISO(appointment.dia_cita);
        return isValid(appointmentDate) && !isBefore(appointmentDate, today);
      });
    }
    
    return filtered.sort((a, b) => {
      // Si el campo no existe en alguno de los objetos, se coloca al final
      if (!a[sortField] && !b[sortField]) return 0;
      if (!a[sortField]) return 1;
      if (!b[sortField]) return -1;
      
      // Para fechas, convertir a objetos Date antes de comparar
      if (sortField === 'inicio_cita' || sortField === 'fin_cita' || sortField === 'dia_cita') {
        const dateA = parseISO(a[sortField]);
        const dateB = parseISO(b[sortField]);
        
        if (!isValid(dateA) && !isValid(dateB)) return 0;
        if (!isValid(dateA)) return 1;
        if (!isValid(dateB)) return -1;
        
        return sortOrder === 'asc' 
          ? dateA.getTime() - dateB.getTime() 
          : dateB.getTime() - dateA.getTime();
      }
      
      // Ordenar por texto de manera insensible a mayúsculas/minúsculas
      const valueA = String(a[sortField]).toLowerCase();
      const valueB = String(b[sortField]).toLowerCase();
      
      // Aplicar el orden seleccionado
      if (sortOrder === 'asc') {
        return valueA.localeCompare(valueB);
      } else {
        return valueB.localeCompare(valueA);
      }
    });
  }, [appointments, sortField, sortOrder, viewMode]);

  // Filtrar pacientes/citas según el término de búsqueda
  const filteredAppointments = useMemo(() => {
    if (!searchTerm.trim()) return sortedAppointments;
    const term = searchTerm.trim().toLowerCase();
    return sortedAppointments.filter(app => {
      return (
        (typeof app["Nombre(s)"] === 'string' && app["Nombre(s)"].toLowerCase().includes(term)) ||
        (typeof app.Apellidos === 'string' && app.Apellidos.toLowerCase().includes(term)) ||
        (app.DNI && String(app.DNI).toLowerCase().includes(term)) ||
        (typeof app.Correo === 'string' && app.Correo.toLowerCase().includes(term)) ||
        (app.Telefono && String(app.Telefono).toLowerCase().includes(term)) ||
        (typeof app["Tratamiento de Interés"] === 'string' && app["Tratamiento de Interés"].toLowerCase().includes(term))
      );
    });
  }, [searchTerm, sortedAppointments]);

  const handleOpenForm = (appointment: any = null) => {
    if (appointment) {
      console.log('Editando cita:', appointment);
      setSelectedAppointment(appointment);
      
      if (appointment.historial) {
        // Usar la función de procesamiento para manejar correctamente el historial
        const processedEntries = processHistorial(appointment.historial);
        console.log('Entradas de historial procesadas:', processedEntries);
        setHistorialEntries(processedEntries);
      } else {
        setHistorialEntries([]);
      }
      
      setNewHistorialTitle('');
      setNewHistorialContent('');
      setNewHistorialLink('');
      
      // Verificar automáticamente el estado del bucket cuando se abre el historial
      diagnoseBucketStatus();
    } else {
      setSelectedAppointment(null);
      setHistorialEntries([]);
      setNewHistorialTitle('');
      setNewHistorialContent('');
      setNewHistorialLink('');
    }
    setOpen(true);
  };

  const handleCloseForm = () => {
    setOpen(false);
    setSelectedAppointment(null);
    setHistorialText('');
  };

  const handleChangeHistorial = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setHistorialText(e.target.value);
  };

  // Guardar todas las entradas de historial
  const handleSubmitHistorial = async () => {
    if (!selectedAppointment) return;
    
    try {
      // Mostrar mensaje de inicio del proceso
      showSnackbar('Guardando historial en la base de datos...', 'info');
      
      // Procesar las entradas para garantizar que sean objetos básicos limpios
      const cleanEntries = historialEntries.map(entry => {
        // Crear un objeto limpio con los campos básicos
        const cleanEntry: HistorialEntry = {
          title: entry.title || 'Entrada sin título',
          date: entry.date || new Date().toISOString(),
          content: entry.content || ''
        };
        
        // Añadir campos de archivo solo si hay un archivo
        if (entry.file) {
          cleanEntry.file = entry.file;
          cleanEntry.fileName = entry.fileName || 'archivo.dat';
          cleanEntry.fileType = entry.fileType || 'application/octet-stream';
        } else if (entry.image) {
          // Mantener compatibilidad con el campo antiguo 'image'
          cleanEntry.image = entry.image;
        }
        
        return cleanEntry;
      });
      
      // Log para depuración
      console.log('Guardando historial limpio:', cleanEntries);
      console.log('ID de la cita:', selectedAppointment.id);
      
      // Guardar en la base de datos
      const { data, error } = await supabase
        .from('citas_clinicas')
        .update({ 
          historial: cleanEntries
        })
        .eq('id', selectedAppointment.id)
        .select();
      
      if (error) {
        console.error('Error al actualizar historial:', error);
        showSnackbar(`Error al guardar: ${error.message}`, 'error');
        return;
      }
      
      console.log('Respuesta de Supabase:', data);
      showSnackbar('¡Historial y archivos guardados correctamente en la base de datos!', 'success');
      
      // Recargar los datos después de guardar
      setTimeout(() => {
        loadAppointments();
        handleCloseForm();
      }, 1500);
    } catch (err: any) {
      console.error('Error al guardar historial:', err);
      showSnackbar(`Error: ${err.message}`, 'error');
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Fecha no disponible';
    
    try {
      const date = parseISO(dateString);
      if (!isValid(date)) return 'Fecha inválida';
      
      return format(date, 'PPP', { locale: es });
    } catch (error) {
      return 'Error en formato';
    }
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return 'Hora no disponible';
    
    try {
      const date = parseISO(timeString);
      if (!isValid(date)) return 'Hora inválida';
      
      return format(date, 'HH:mm', { locale: es });
    } catch (error) {
      return 'Error en formato';
    }
  };

  // Manejar cambios en el título de la nueva entrada
  const handleHistorialTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewHistorialTitle(e.target.value);
  };

  // Manejar cambios en el contenido de la nueva entrada
  const handleHistorialContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewHistorialContent(e.target.value);
  };

  // Función para seleccionar archivos con mejor manejo de errores
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Limpiar selección anterior
    setSelectedFile(null);
    setFilePreviewUrl(null);
    
    const files = e.target.files;
    
    if (!files || files.length === 0) {
      console.log('No se seleccionó ningún archivo');
      return;
    }
    
    const file = files[0];
    console.log('Archivo seleccionado:', file.name, file.type, file.size);
    
    // Verificar tamaño máximo (10MB)
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB
    if (file.size > MAX_SIZE) {
      showSnackbar(`El archivo es demasiado grande. El tamaño máximo es 10MB`, 'error');
      e.target.value = ''; // Limpiar el input
      return;
    }
    
    // Establecer el archivo seleccionado
    setSelectedFile(file);
    
    // Generar vista previa para imágenes
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          console.log('Vista previa de imagen generada');
          setFilePreviewUrl(event.target.result as string);
        }
      };
      reader.onerror = (error) => {
        console.error('Error al generar vista previa:', error);
        setFilePreviewUrl(null);
      };
      reader.readAsDataURL(file);
    } else {
      // Para no-imágenes, limpiar la URL de previsualización
      setFilePreviewUrl(null);
      console.log('Archivo no-imagen seleccionado, no se generará vista previa');
    }
  };
  
  // Eliminar el archivo seleccionado
  const handleRemoveSelectedFile = () => {
    setSelectedFile(null);
    setFilePreviewUrl(null);
  };
  
  // Modificar la función uploadFileToStorage para manejar mejor los errores
  const uploadFileToStorage = async (file: File): Promise<{url: string, fileName: string, fileType: string} | null> => {
    try {
      setUploadingFile(true);
      console.log('Iniciando subida de archivo:', file.name, file.type, file.size);
      
      // Validar que el archivo no esté vacío
      if (file.size === 0) {
        throw new Error('El archivo está vacío');
      }
      
      // Configuración fija para el bucket - usar un valor consistente
      const BUCKET_NAME = 'patient-files';
      
      // Verificar que el bucket existe antes de intentar subir
      console.log('Verificando existencia del bucket:', BUCKET_NAME);
      const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
      
      if (bucketsError) {
        console.error('Error al listar buckets:', bucketsError);
        throw new Error(`No se pudo verificar si el bucket existe: ${bucketsError.message}`);
      }
      
      const bucketExists = buckets?.some(b => b.name === BUCKET_NAME);
      console.log('Buckets disponibles:', buckets?.map(b => b.name).join(', '));
      
      if (!bucketExists) {
        // Si no existe, intentar crearlo automáticamente
        try {
          console.log(`El bucket "${BUCKET_NAME}" no existe. Intentando crearlo automáticamente...`);
          const { data: createData, error: createError } = await supabase.storage.createBucket(BUCKET_NAME, {
            public: true
          });
          
          if (createError) {
            console.error('Error al crear bucket:', createError);
            throw new Error(`No se pudo crear el bucket "${BUCKET_NAME}". Por favor, créalo manualmente en Supabase → Storage → New Bucket con el nombre exacto "${BUCKET_NAME}" y márcalo como público.`);
          }
          
          console.log('Bucket creado exitosamente:', createData);
          showSnackbar(`Se ha creado el bucket "${BUCKET_NAME}" para almacenar archivos de pacientes.`, 'success');
        } catch (createBucketError: any) {
          console.error('Error al crear bucket:', createBucketError);
          throw new Error(`El bucket "${BUCKET_NAME}" no existe y no se pudo crear automáticamente. Error: ${createBucketError.message}`);
        }
      }
      
      // Generar nombre de archivo único pero limpio
      const timestamp = new Date().getTime();
      const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const uniqueFileName = `${timestamp}_${cleanFileName}`;
      
      // Usar ruta uploads/ para organizar los archivos
      const filePath = `uploads/${uniqueFileName}`;
      
      console.log('Preparando carga a', BUCKET_NAME, 'ruta:', filePath);
      
      // Mostrar feedback al usuario
      showSnackbar('Subiendo archivo, esto puede tomar unos momentos...', 'info');
      
      // Intento simplificado de subida con manejo específico de errores
      const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(filePath, file, {
          upsert: true,
          cacheControl: '3600'
        });
        
      if (error) {
        console.error('Error detallado de Supabase Storage:', error);
        
        // Mensajes de error específicos según el tipo de problema
        if (error.message.includes('bucket') || error.message.includes('not found') || error.message.includes('does not exist')) {
          throw new Error(`El bucket "${BUCKET_NAME}" no existe o no tiene permisos. Favor de crearlo desde el panel de Supabase Storage.`);
        } else if (error.message.includes('security policy') || error.message.includes('permission')) {
          throw new Error(`No tienes permisos suficientes. Verifica la configuración de RLS para anonymous en Supabase.`);
        }
        
        throw error;
      }
      
      if (!data || !data.path) {
        throw new Error('La subida fue exitosa pero no se recibió la ruta del archivo.');
      }
      
      console.log('Archivo subido con éxito, obteniendo URL pública');
      
      // Intentar obtener URL pública
      const { data: urlData } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(filePath);
      
      if (!urlData || !urlData.publicUrl) {
        throw new Error('No se pudo obtener la URL pública del archivo. Verifica que el bucket esté configurado como público.');
      }
      
      console.log('URL pública obtenida:', urlData.publicUrl);
      
      // Prueba de accesibilidad de la URL
      try {
        const testResponse = await fetch(urlData.publicUrl, { method: 'HEAD' });
        console.log('Test de accesibilidad de URL:', testResponse.status);
        if (testResponse.status >= 400) {
          console.warn('La URL del archivo podría no ser accesible, status:', testResponse.status);
          showSnackbar('Advertencia: La URL del archivo podría no ser accesible públicamente', 'warning');
        }
      } catch (testError) {
        console.warn('Error al probar accesibilidad de URL:', testError);
      }
      
      // Crear respuesta con todos los datos necesarios
      return {
        url: urlData.publicUrl,
        fileName: file.name,
        fileType: file.type || 'application/octet-stream'
      };
    } catch (error: any) {
      // Manejo de errores con mensajes amigables para el usuario
      let errorMessage = 'Error desconocido al subir el archivo.';
      
      if (error.message.includes('bucket')) {
        errorMessage = `Error de configuración: ${error.message}`;
        console.error('⚠️ Error de bucket de Supabase:', error);
        showSnackbar('Para solucionar el problema de subida de archivos, sigue estos pasos:', 'info');
        setTimeout(() => {
          showSnackbar('1. Ve al panel de Supabase, sección Storage', 'info');
        }, 2000);
        setTimeout(() => {
          showSnackbar('2. Crea un bucket llamado "patient-files" y configúralo como público', 'info');
        }, 4000);
        setTimeout(() => {
          showSnackbar('3. Asegúrate de tener una política RLS que permita operaciones anónimas', 'info');
        }, 6000);
      } else if (error.message.includes('security policy')) {
        errorMessage = 'Error de permisos: Necesitas configurar políticas RLS en Supabase.';
        console.error('⚠️ Error de permisos en Supabase:', error);
        showSnackbar('Se requiere configurar permisos para subir archivos', 'warning');
      } else {
        errorMessage = `Error: ${error.message}`;
        console.error('Error general al subir archivo:', error);
      }
      
      showSnackbar(errorMessage, 'error');
      return null;
    } finally {
      setUploadingFile(false);
    }
  };

  // Función para probar la configuración de Storage sin intentar crear buckets
  const checkSupabaseBucket = async () => {
    try {
      const bucketName = 'patient-files';
      
      // Intentar listar buckets sin crear ninguno
      console.log('Verificando buckets existentes...');
      const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
      
      if (bucketsError) {
        console.error('Error al verificar buckets:', bucketsError);
        return `Error de conexión a Supabase Storage: ${bucketsError.message}`;
      }
      
      const bucketExists = buckets?.some(b => b.name === bucketName);
      console.log(`Buckets disponibles:`, buckets?.map(b => b.name) || []);
      
      if (!bucketExists) {
        return `El bucket "${bucketName}" no existe. Ve a Supabase → Storage → New Bucket → "${bucketName}" → Marca como público.`;
      }
      
      // Si el bucket existe, verificar si podemos obtener acceso a él
      const { data: bucketInfo, error: bucketInfoError } = await supabase.storage.getBucket(bucketName);
      
      if (bucketInfoError) {
        console.error('Error al acceder al bucket:', bucketInfoError);
        return `El bucket "${bucketName}" existe pero no puedes acceder a él: ${bucketInfoError.message}`;
      }
      
      // Verificar si el bucket es público
      if (bucketInfo && !bucketInfo.public) {
        return `El bucket "${bucketName}" existe pero NO está configurado como público. Cambia esta configuración en Supabase.`;
      }
      
      console.log('Bucket configurado correctamente:', bucketInfo);
      return null; // Todo OK
    } catch (error: any) {
      console.error('Error al verificar Supabase Storage:', error);
      return `Error al verificar Supabase Storage: ${error.message}`;
    }
  };

  // Función para renderizar el botón de añadir entrada
  const renderAddEntryButton = () => {
    return (
      <Button
        variant="contained"
        color="primary"
        startIcon={<CheckCircleOutlineIcon />}
        onClick={handleAddHistorialEntry}
        disabled={!newHistorialTitle.trim()}
        sx={{ 
          borderRadius: '20px',
          px: 3,
          py: 1,
          textTransform: 'none',
          boxShadow: 2
        }}
      >
        Añadir entrada
      </Button>
    );
  };

  // Añadir nueva entrada al historial con posible archivo
  const handleAddHistorialEntry = async () => {
    if (!newHistorialTitle.trim()) {
      showSnackbar('Por favor, complete al menos el título del historial', 'warning');
      return;
    }
    try {
      const titleToSave = newHistorialTitle.trim();
      const contentToSave = newHistorialContent.trim();
      const dateToSave = new Date().toISOString();
      const linkToSave = newHistorialLink.trim() || undefined;
      const newEntry = {
        title: titleToSave,
        date: dateToSave,
        content: contentToSave,
        link: linkToSave
      };
      const updatedEntries = [...historialEntries, newEntry];
      setHistorialEntries(updatedEntries);
      setNewHistorialTitle('');
      setNewHistorialContent('');
      setNewHistorialLink('');
      // Guardar cambios inmediatamente si hay un paciente seleccionado
      if (selectedAppointment && selectedAppointment.id) {
        try {
          const { data, error } = await supabase
            .from('citas_clinicas')
            .update({ historial: updatedEntries })
            .eq('id', selectedAppointment.id)
            .select();
          if (error) {
            console.error('Error al guardar la entrada en la base de datos:', error);
            showSnackbar(`Error al guardar en la base de datos: ${error.message}`, 'error');
          } else {
            showSnackbar('Entrada añadida y guardada correctamente', 'success');
          }
        } catch (saveError) {
          console.error('Error al guardar:', saveError);
          showSnackbar(`Error al guardar: ${saveError.message}`, 'error');
        }
      } else {
        showSnackbar('Entrada añadida correctamente. No olvides guardar los cambios.', 'success');
      }
    } catch (error) {
      console.error('Error al añadir entrada:', error);
      showSnackbar(`Error: ${error.message}`, 'error');
    }
  };

  // Expandir o contraer una entrada del historial
  const toggleExpandEntry = (index: number) => {
    if (expandedEntry === index) {
      setExpandedEntry(null);
    } else {
      setExpandedEntry(index);
    }
  };

  // Eliminar entrada del historial
  const handleRemoveHistorialEntry = (index: number) => {
    const updatedEntries = [...historialEntries];
    updatedEntries.splice(index, 1);
    setHistorialEntries(updatedEntries);
  };

  // Formatear fecha relativa
  const formatRelativeDate = (dateString: string) => {
    try {
      const date = parseISO(dateString);
      if (!isValid(date)) return 'Fecha inválida';
      return formatDistanceToNow(date, { addSuffix: true, locale: es });
    } catch (error) {
      return 'Fecha desconocida';
    }
  };

  // Formatear fecha y hora completas
  const formatFullDate = (dateString: string) => {
    try {
      const date = parseISO(dateString);
      if (!isValid(date)) return 'Fecha inválida';
      
      return format(date, 'dd/MM/yyyy HH:mm', { locale: es });
    } catch (error) {
      return 'Fecha desconocida';
    }
  };

  // Crear un componente más llamativo para los archivos adjuntos en el historial
  const AttachmentBadge = ({ entry }) => {
    if (!entry || (!entry.file && !entry.image)) return null;
    
    const fileUrl = entry.file || entry.image;
    const isImage = entry.fileType?.startsWith('image/') || (entry.image && !entry.file);
    const fileName = entry.fileName || (isImage ? 'imagen.jpg' : 'archivo');
    
    return (
      <Box 
        sx={{
          mt: 1.5,
          p: 1.5,
          border: '1px solid',
          borderColor: isImage ? alpha(theme.palette.primary.main, 0.3) : alpha(theme.palette.info.main, 0.3),
          borderRadius: 1,
          backgroundColor: isImage ? alpha(theme.palette.primary.main, 0.05) : alpha(theme.palette.info.main, 0.05),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {isImage ? (
            <ImageIcon color="primary" sx={{ mr: 1.5 }} />
          ) : (
            <AttachFileIcon color="info" sx={{ mr: 1.5 }} />
          )}
          <Typography variant="body2" fontWeight="medium" color={isImage ? "primary" : "info"}>
            {isImage ? 'Imagen adjunta: ' : 'Archivo adjunto: '}
            <span style={{ fontWeight: 'bold' }}>{fileName}</span>
          </Typography>
        </Box>
        <Button
          component="a"
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          download={fileName}
          variant="contained"
          size="small"
          color={isImage ? "primary" : "info"}
          startIcon={<GetAppIcon />}
          sx={{ ml: 2, borderRadius: 28, minWidth: 'auto' }}
        >
          Descargar
        </Button>
      </Box>
    );
  };

  // Mostrar indicador de archivo adjunto en la vista previa de la entrada
  const renderAttachmentIndicator = (entry) => {
    // Verificar si hay un archivo adjunto
    const hasFile = entry && (entry.file || entry.image);
    if (!hasFile) return null;
    
    // Determinar si es una imagen o un archivo regular
    const isImage = entry.fileType?.startsWith('image/') || (entry.image && !entry.file);
    
    // Determinar el nombre del archivo a mostrar
    const fileName = entry.fileName || (isImage ? 'imagen' : 'archivo');
    
    return (
      <Chip
        size="small"
        icon={isImage ? <ImageIcon /> : <AttachFileIcon />}
        label={fileName}
        sx={{
          mt: 0.5,
          height: 24,
          fontSize: '0.7rem',
          backgroundColor: alpha(theme.palette.info.light, 0.15),
          color: theme.palette.info.dark,
          '& .MuiChip-icon': {
            color: theme.palette.info.main,
          }
        }}
      />
    );
  };

  // Renderizar una tarjeta de cita
  const renderAppointmentCard = (appointment: any) => {
    if (!appointment) return null;
    
    // Verificar que la cita tenga un ID válido
    if (appointment.id === undefined || appointment.id === null) {
      console.warn('Cita sin ID detectada:', appointment);
      return null;
    }
    
    // Determinar si es una cita pasada
    const appointmentDate = parseISO(appointment.dia_cita);
    const isPastAppointment = isValid(appointmentDate) && isBefore(appointmentDate, startOfToday());
    
    // Determinar colores según el tipo de tratamiento
    const treatmentType = appointment["Tratamiento de Interés"] || '';
    const categoryKey = getCategoryKey(treatmentType);
    let cardColor = CATEGORIAS[categoryKey].color;
    let cardBgColor = CATEGORIAS[categoryKey].bg;
    // Si es una cita pasada, atenuar colores
    if (isPastAppointment) {
      cardColor = alpha(cardColor, 0.6) as string;
      cardBgColor = alpha(cardBgColor, 0.5) as string;
    }
    
    // Formatear nombre del paciente
    const firstName = appointment["Nombre(s)"] || '';
    const lastName = appointment.Apellidos || '';
    const displayName = `${firstName} ${lastName}`.trim() || 'Paciente sin nombre';
    
    // Iniciales para avatar
    const nameLetter = firstName.charAt(0).toUpperCase();
    const apellidoLetter = lastName.charAt(0).toUpperCase();
    
    // Determinar si hay entradas de historial
    const hasHistorialEntries = 
      appointment.historial && 
      (Array.isArray(appointment.historial) && appointment.historial.length > 0);
    
    // Contar entradas de historial
    const historialCount = hasHistorialEntries ? 
      (Array.isArray(appointment.historial) && typeof appointment.historial[0] === 'object' ? 
        appointment.historial.length : 1) : 0;
    
    return (
      <Paper 
        elevation={2}
        sx={{ 
          p: 0, 
          borderRadius: '16px',
          transition: 'all 0.3s ease',
          overflow: 'hidden',
          '&:hover': {
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
            transform: 'translateY(-4px)'
          },
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          height: '100%',
          background: `linear-gradient(to bottom, ${cardBgColor}, #fff)`,
          border: `2px solid ${cardColor}`,
          opacity: isPastAppointment ? 0.85 : 1
        }}
      >
        {/* Header */}
        <Box 
          sx={{ 
            p: 2.5, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            background: `linear-gradient(135deg, ${cardBgColor} 0%, ${alpha(cardBgColor, 0.5)} 100%)`,
            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.7)}`,
            position: 'relative'
          }}
        >
          <Avatar 
            sx={{ 
              bgcolor: cardColor,
              color: 'white',
              width: 50,
              height: 50,
              boxShadow: '0 3px 6px rgba(0, 0, 0, 0.1)'
            }}
          >
            {nameLetter}{apellidoLetter}
          </Avatar>
          
          <Box sx={{ flexGrow: 1 }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 'bold',
                lineHeight: 1.2,
                mb: 0.5,
                color: isPastAppointment ? theme.palette.text.secondary : theme.palette.text.primary
              }}
              noWrap
            >
              {displayName}
            </Typography>
            
            <Chip 
              size="small" 
              icon={<BadgeIcon />} 
              label={appointment.DNI || 'Sin DNI'}
              sx={{ 
                height: 24,
                bgcolor: alpha(theme.palette.warning.light, 0.2),
                color: theme.palette.warning.dark,
                fontWeight: 'medium'
              }}
            />
          </Box>
          
          {/* Menú de opciones */}
          <IconButton 
            size="small"
            onClick={(e) => handleMenuClick(e, appointment)}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8
            }}
            disabled={false} // Asegura que nunca esté deshabilitado
          >
            <MoreVertIcon />
          </IconButton>
          
          {isPastAppointment && (
            <Chip
              size="small"
              icon={<HistoryIcon />}
              label="Cita pasada"
              sx={{
                position: 'absolute',
                top: 8,
                right: 40,
                height: 24,
                bgcolor: alpha(theme.palette.grey[500], 0.2),
                color: theme.palette.text.secondary
              }}
            />
          )}
        </Box>
        
        {/* Content */}
        <Box sx={{ p: 2.5, flexGrow: 1 }}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                <CalendarTodayIcon 
                  sx={{ 
                    fontSize: 20, 
                    mr: 1, 
                    color: cardColor
                  }} 
                />
                <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                  {formatDate(appointment.dia_cita)}
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                <AccessTimeIcon 
                  sx={{ 
                    fontSize: 20, 
                    mr: 1, 
                    color: cardColor
                  }} 
                />
                <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                  {formatTime(appointment.inicio_cita)}
                  {appointment.fin_cita && (
                    <>
                      {' - '}{formatTime(appointment.fin_cita)}
                    </>
                  )}
                </Typography>
              </Box>
              {/* Duración, validada y en línea separada */}
              <Box>
                {(() => {
                  // Soporta formatos: 'YYYY-MM-DD HH:mm:ss', 'HH:mm', 'HH:mm:ss', ISO
                  const parseTime = (str) => {
                    if (!str) return null;
                    if (str.includes(' ')) {
                      // 'YYYY-MM-DD HH:mm:ss'
                      const [fecha, hora] = str.split(' ');
                      return makeLocalDate(fecha, hora);
                    }
                    if (/^\d{2}:\d{2}(:\d{2})?$/.test(str)) {
                      // Solo hora
                      const today = new Date();
                      const [hh, mm, ss] = str.split(':');
                      return new Date(today.getFullYear(), today.getMonth(), today.getDate(), Number(hh), Number(mm), Number(ss) || 0);
                    }
                    // ISO
                    const d = new Date(str);
                    return isNaN(d.getTime()) ? null : d;
                  };
                  const start = parseTime(appointment.inicio_cita);
                  const end = parseTime(appointment.fin_cita);
                  if (start && end) {
                    const mins = Math.max(1, Math.round((end.getTime() - start.getTime()) / 60000));
                    return <Typography variant="caption" color="text.secondary" sx={{ ml: 4 }}>Duración: {mins} min</Typography>;
                  }
                  return <Typography variant="caption" color="text.secondary" sx={{ ml: 4 }}>Duración: No disponible</Typography>;
                })()}
                </Box>
              </Grid>
          </Grid>
        </Box>
        
        {/* Footer/Actions */}
        <Box 
          sx={{ 
            p: 2, 
            borderTop: `1px solid ${alpha(theme.palette.divider, 0.7)}`,
            display: 'flex', 
            justifyContent: 'flex-end'
          }}
        >
          <Button
            variant="outlined"
            size="small"
            startIcon={<EditIcon />}
            onClick={() => handleOpenForm(appointment)}
            sx={{
              borderRadius: '20px',
              textTransform: 'none',
              mr: 1
            }}
          >
            Historial
          </Button>
        </Box>
      </Paper>
    );
  };

  // Función para renderizar la pestaña de historial médico que faltaba
  const renderMedicalHistoryTab = () => {
    if (!selectedAppointment) return null;
    
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Historial Médico de {selectedAppointment["Nombre(s)"]} {selectedAppointment.Apellidos}
        </Typography>
        
        {historialEntries.length > 0 ? (
          <Timeline>
            {historialEntries.map((entry, index) => (
              <TimelineItem key={`historial-${index}`}>
                <TimelineOppositeContent color="text.secondary">
                  {formatFullDate(entry.date)}
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineDot color="primary" />
                  {index < historialEntries.length - 1 && <TimelineConnector />}
                </TimelineSeparator>
                <TimelineContent>
                  <Typography variant="subtitle1">{entry.title}</Typography>
                  <Typography variant="body2">{entry.content}</Typography>
                  {entry.file && (
                    <Button 
                      variant="outlined" 
                      size="small" 
                      href={entry.file}
                      target="_blank"
                      startIcon={<GetAppIcon />}
                      sx={{ mt: 1 }}
                    >
                      Descargar archivo
                    </Button>
                  )}
                  {entry.link && (
                    <Box sx={{ mt: 1 }}>
                      <Typography variant="caption" color="primary">
                        <a href={entry.link} target="_blank" rel="noopener noreferrer">
                          {entry.link}
                        </a>
                      </Typography>
                    </Box>
                  )}
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        ) : (
          <Typography color="text.secondary">No hay entradas de historial médico</Typography>
        )}
      </Box>
    );
  };

  // Diagnóstico automático del estado del bucket
  const diagnoseBucketStatus = async () => {
    try {
      setCheckingBucket(true);
      console.log('Diagnóstico automático del bucket de archivos...');
      
      const bucketName = 'patient-files';
      const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
      
      if (bucketsError) {
        console.error('Error al verificar buckets:', bucketsError);
        showSnackbar('No se puede acceder al almacenamiento. Revisa la configuración de Supabase.', 'warning');
        return;
      }
      
      const bucketExists = buckets?.some(b => b.name === bucketName);
      console.log(`Buckets disponibles:`, buckets?.map(b => b.name) || []);
      
      if (!bucketExists) {
        showSnackbar(`⚠️ No se pueden subir archivos: El bucket "${bucketName}" no existe. Debe crearlo en Supabase Storage.`, 'error');
      } else {
        // Si el bucket existe, verificar acceso y permisos
        try {
          // Intento de listar archivos para probar permisos
          const { data, error } = await supabase.storage
            .from(bucketName)
            .list();
            
          if (error) {
            if (error.message.includes('security') || error.message.includes('policy') || error.message.includes('permission')) {
              showSnackbar('⚠️ El bucket existe pero faltan permisos para subir archivos. Configure RLS en Supabase.', 'warning');
            } else {
              showSnackbar('El bucket existe pero hay un problema de acceso: ' + error.message, 'warning');
            }
          } else {
            console.log('Diagnóstico: El bucket está correctamente configurado');
            // No mostrar mensaje si todo está bien para no molestar al usuario
          }
        } catch (err) {
          console.error('Error al probar permisos:', err);
        }
      }
    } catch (err) {
      console.error('Error en diagnóstico de bucket:', err);
    } finally {
      setCheckingBucket(false);
    }
  };

  // Manejar clic en el menú de opciones
  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, appointment: any) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget as HTMLElement); // referencia real al DOM
    setSelectedActionAppointment(appointment);
  };

  // Cerrar el menú de opciones
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Abrir modal de confirmación para borrar
  const handleConfirmDelete = () => {
    setConfirmDeleteOpen(true);
    handleMenuClose();
  };

  // Cancelar borrado
  const handleCancelDelete = () => {
    setConfirmDeleteOpen(false);
    setSelectedActionAppointment(null);
  };

  // Confirmar borrado
  const handleDeleteAppointment = async () => {
    if (!selectedActionAppointment) return;
    
    try {
      showSnackbar('Eliminando registro...', 'info');
      
      const { error } = await supabase
        .from('citas_clinicas')
        .delete()
        .eq('id', selectedActionAppointment.id);
      
      if (error) {
        console.error('Error al eliminar:', error);
        showSnackbar(`Error al eliminar: ${error.message}`, 'error');
        return;
      }
      
      showSnackbar('Registro eliminado correctamente', 'success');
      setConfirmDeleteOpen(false);
      setSelectedActionAppointment(null);
      
      // Recargar datos
      setTimeout(() => {
        loadAppointments();
      }, 1000);
    } catch (err: any) {
      console.error('Error al eliminar:', err);
      showSnackbar(`Error: ${err.message}`, 'error');
    }
  };

  // Cambia la firma de handleEditClick para aceptar un argumento
  const handleEditClick = (appointment = null) => {
    const appt = appointment || selectedActionAppointment;
    if (!appt) {
      showSnackbar('Error: No hay paciente seleccionado para editar', 'error');
      return;
    }
    // Calcular duración en minutos a partir de inicio_cita y fin_cita (robusto)
    let duracion = 60;
    if (
      typeof appt.inicio_cita === 'string' &&
      typeof appt.fin_cita === 'string' &&
      appt.inicio_cita.includes(' ') &&
      appt.fin_cita.includes(' ')
    ) {
      const [fechaIni, horaIni] = appt.inicio_cita.split(' ');
      const [fechaFin, horaFin] = appt.fin_cita.split(' ');
      if (fechaIni && horaIni && fechaFin && horaFin) {
        const start = makeLocalDate(fechaIni, horaIni);
        const end = makeLocalDate(fechaFin, horaFin);
        duracion = Math.max(1, Math.round((end.getTime() - start.getTime()) / 60000));
      }
    }
    setEditFormData({
      nombre: appt["Nombre(s)"] || '',
      apellidos: appt.Apellidos || '',
      dni: appt.DNI || '',
      correo: appt.Correo || '',
      telefono: appt.id || '',
      tratamiento: appt["Tratamiento de Interés"] || '',
      dia_cita: appt.dia_cita || '',
      inicio_cita: appt.inicio_cita ? appt.inicio_cita.substring(11, 16) : '',
      duracion,
    });
    setConfirmEditOpen(true);
    handleMenuClose();
  };

  // Cancelar edición
  const handleCancelEdit = () => {
    setConfirmEditOpen(false);
    setSelectedActionAppointment(null);
    setEditFormData({});
  };

  // Actualizar campo en formulario de edición
  const handleEditFormChange = (field: string, value: string) => {
    setEditFormData(prev => {
      if (field === 'duracion') {
        // Forzar a número y nunca NaN
        const num = Number(value);
        return {
          ...prev,
          [field]: isNaN(num) || num < 1 ? 60 : num
        };
      }
      return {
      ...prev,
      [field]: value
      };
    });
  };

  // Guardar cambios de edición
  const handleSaveEdit = async () => {
    if (!selectedActionAppointment) return;
    try {
      showSnackbar('Guardando cambios...', 'info');
      // Formatear fecha y hora
      let fechaSQL = '';
      if (editFormData.dia_cita) {
        if (/^\d{4}-\d{2}-\d{2}$/.test(editFormData.dia_cita)) {
          fechaSQL = editFormData.dia_cita;
        } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(editFormData.dia_cita)) {
          const [d, m, y] = editFormData.dia_cita.split('/');
          fechaSQL = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
        } else {
          fechaSQL = editFormData.dia_cita;
        }
      }
      let horaSQL = '';
      if (editFormData.inicio_cita) {
        if (/^\d{2}:\d{2}$/.test(editFormData.inicio_cita)) {
          horaSQL = `${editFormData.inicio_cita}:00`;
        } else {
          const match = editFormData.inicio_cita.match(/(\d{1,2}):(\d{2})/);
          if (match) {
            horaSQL = `${match[1].padStart(2, '0')}:${match[2]}:00`;
          } else {
            horaSQL = '00:00:00';
          }
        }
      } else {
        showSnackbar('La hora de inicio es obligatoria y debe estar en formato HH:mm', 'error');
        return;
      }
      // Combinar fecha y hora para timestamp
      let inicioCitaTimestamp = '';
      if (fechaSQL && horaSQL) {
        inicioCitaTimestamp = `${fechaSQL} ${horaSQL}`;
      } else if (fechaSQL) {
        inicioCitaTimestamp = `${fechaSQL} 00:00:00`;
      } else {
        showSnackbar('La fecha es obligatoria y debe estar en formato válido', 'error');
        return;
      }
      // Validar duración
      const duracionMin = parseInt(editFormData.duracion);
      if (isNaN(duracionMin) || duracionMin < 1) {
        showSnackbar('La duración debe ser un número positivo', 'error');
        return;
      }
      // Calcular fin_cita según duración
      let finCitaTimestamp = inicioCitaTimestamp;
      if (inicioCitaTimestamp) {
        const [fecha, hora] = inicioCitaTimestamp.split(' ');
        const dateObj = makeLocalDate(fecha, hora);
        dateObj.setMinutes(dateObj.getMinutes() + duracionMin);
        // Formato YYYY-MM-DD HH:mm:ss
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, '0');
        const d = String(dateObj.getDate()).padStart(2, '0');
        const hh = String(dateObj.getHours()).padStart(2, '0');
        const mm = String(dateObj.getMinutes()).padStart(2, '0');
        const ss = String(dateObj.getSeconds()).padStart(2, '0');
        finCitaTimestamp = `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
      }
      // Detectar si el teléfono (id) cambió
      const nuevoId = editFormData.telefono;
      const idOriginal = selectedActionAppointment.id;
      const updateData = {
        id: nuevoId,
          "Nombre(s)": editFormData.nombre,
          "Apellidos": editFormData.apellidos,
        DNI: editFormData.dni,
        Correo: editFormData.correo,
        "Tratamiento de Interés": editFormData.tratamiento,
        dia_cita: fechaSQL,
        inicio_cita: inicioCitaTimestamp,
        fin_cita: finCitaTimestamp,
      };
      if (nuevoId !== idOriginal) {
        // Si el id cambió, hacer delete+insert para simular update de PK
        const { error: delError } = await supabase
          .from('citas_clinicas')
          .delete()
          .eq('id', idOriginal);
        if (delError) {
          showSnackbar(`Error al actualizar el teléfono: ${delError.message}`, 'error');
          return;
        }
        const { error: insError } = await supabase
          .from('citas_clinicas')
          .insert([updateData]);
        if (insError) {
          showSnackbar(`Error al guardar el nuevo teléfono: ${insError.message}`, 'error');
          return;
        }
        showSnackbar('Información y teléfono actualizados correctamente', 'success');
      } else {
        // Si el id no cambió, solo update normal
        const { error } = await supabase
          .from('citas_clinicas')
          .update(updateData)
          .eq('id', idOriginal);
      if (error) {
        showSnackbar(`Error al guardar: ${error.message}`, 'error');
        return;
      }
      showSnackbar('Información actualizada correctamente', 'success');
      }
      setConfirmEditOpen(false);
      setSelectedActionAppointment(null);
      setEditFormData({});
        loadAppointments();
    } catch (err: any) {
      console.error('Error al actualizar:', err);
      showSnackbar(`Error al actualizar: ${err.message}`, 'error');
    }
  };

  // Ver detalles del paciente
  const handleViewDetails = () => {
    // Simplemente abrir el historial para este paciente
    handleOpenForm(selectedActionAppointment);
    handleMenuClose();
  };

  return (
    <Box p={3}>
      {/* Elimino el bloque de debug visual temporal */}

      <Box mb={4} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Historial de Pacientes
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<PersonAddIcon />}
            onClick={handleOpenAddPatient}
            sx={{ borderRadius: 3, fontWeight: 'bold', boxShadow: 2 }}
          >
            Agregar Paciente
          </Button>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<RefreshIcon />}
            onClick={() => {
              loadAppointments();
              showSnackbar('Recargando datos...', 'info');
            }}
          >
            Actualizar
          </Button>
        </Box>
      </Box>

      {/* Buscador universal */}
      <Box mb={3}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Buscar por nombre, DNI, correo, teléfono, tratamiento..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon style={{ color: '#1976D2' }} />
              </InputAdornment>
            ),
            sx: {
              borderRadius: 3,
              background: '#fff',
              fontWeight: 'bold',
              fontSize: '1.1rem',
              boxShadow: '0 2px 8px rgba(56,132,228,0.08)',
              border: '2px solid #1976D2',
              color: '#1976D2',
              '& input': {
                color: '#1976D2',
                fontWeight: 600
              },
              '&:hover': { background: '#f5faff' }
            }
          }}
          InputLabelProps={{ style: { color: '#1976D2' } }}
        />
      </Box>

      <Box mb={4}>
        <Paper sx={{ width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{ 
              borderBottom: 1, 
              borderColor: 'divider',
              '& .MuiTab-root': {
                py: 2
              }
            }}
          >
            <Tab 
              icon={<PersonIcon />} 
              iconPosition="start" 
              label="Todas las Citas" 
              onClick={() => setViewMode('all')}
            />
            <Tab 
              icon={<HistoryIcon />} 
              iconPosition="start" 
              label="Citas Pasadas" 
              onClick={() => setViewMode('past')}
            />
            <Tab 
              icon={<CalendarTodayIcon />} 
              iconPosition="start" 
              label="Citas Próximas" 
              onClick={() => setViewMode('upcoming')}
            />
          </Tabs>
        </Paper>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
          <CircularProgress />
        </Box>
      ) : error ? (
        <Paper 
          elevation={3} 
          sx={{ 
            p: 3, 
            borderRadius: 2, 
            textAlign: 'center',
            bgcolor: alpha('#fff5f5', 0.7), 
            borderLeft: '4px solid #f56565'
          }}
        >
          <Typography variant="h6" gutterBottom color="error">
            Error al cargar datos
          </Typography>
          <Typography variant="body1">
            {error}
          </Typography>
          <Button 
            variant="contained" 
            color="primary" 
            sx={{ mt: 2 }}
            onClick={() => loadAppointments()}
          >
            Reintentar
          </Button>
        </Paper>
      ) : (
        <TabPanel value={tabValue} index={tabValue}>
          {filteredAppointments.length === 0 ? (
            <Typography variant="body1" color="text.secondary" align="center" sx={{ mt: 4 }}>
              No se encontraron pacientes o citas para tu búsqueda.
              </Typography>
          ) : (
            <Box>
              <Typography 
                variant="h6" 
                gutterBottom 
                sx={{ 
                  mb: 3, 
                  color: theme.palette.text.secondary,
                  fontWeight: 500
                }}
              >
                {`${filteredAppointments.length} citas encontradas${sortField !== 'id' ? `, ordenadas por ${sortField}` : ''}`}
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 3 }}>
                {filteredAppointments.map(appointment => {
                  if (!appointment || !appointment.id) return null;
                  return (
                    <div key={`appointment-container-${appointment.id}`}>
                      {renderAppointmentCard(appointment)}
                    </div>
                  );
                })}
              </Box>
            </Box>
          )}
        </TabPanel>
      )}

      {/* Modal para editar historial */}
      <Dialog
        open={open}
        onClose={handleCloseForm}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)'
          }
        }}
      >
        <DialogTitle sx={{ 
          bgcolor: theme.palette.primary.main, 
          color: 'white',
          p: 2.5
        }}>
          {selectedAppointment ? (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <MedicalInformationIcon sx={{ mr: 1.5, fontSize: 28 }} />
                <Typography variant="h6" sx={{ fontWeight: 500 }}>
                  Historial de Paciente: <strong>{selectedAppointment["Nombre(s)"]} {selectedAppointment.Apellidos}</strong>
                </Typography>
              </Box>
              <IconButton 
                edge="end" 
                sx={{ color: 'white' }}
                onClick={handleCloseForm} 
                aria-label="close"
              >
                <CloseIcon />
              </IconButton>
            </Box>
          ) : (
            'Error: No se seleccionó ninguna cita'
          )}
        </DialogTitle>
        
        <DialogContent 
          dividers
          sx={{
            p: 0,
            bgcolor: alpha(theme.palette.background.default, 0.5),
          }}
        >
          {selectedAppointment ? (
            <Grid container spacing={0}>
              <Grid item xs={12} md={4} sx={{ 
                borderRight: { md: `1px solid ${alpha(theme.palette.divider, 0.5)}` }, 
                bgcolor: alpha(theme.palette.background.paper, 0.7),
                p: 3,
                display: 'flex',
                flexDirection: 'column'
              }}>
                <Typography 
                  variant="subtitle1" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 'bold', 
                    display: 'flex', 
                    alignItems: 'center',
                    color: theme.palette.primary.main,
                    borderBottom: `1px solid ${alpha(theme.palette.primary.light, 0.3)}`,
                    pb: 1.5,
                    mb: 2
                  }}
                >
                  <CalendarTodayIcon sx={{ mr: 1 }} />
                  Información de la Cita
                </Typography>
                
                <Box sx={{ 
                  bgcolor: 'white', 
                  borderRadius: '8px', 
                  p: 2.5, 
                  boxShadow: `inset 0 0 0 1px ${alpha(theme.palette.divider, 0.7)}`,
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Avatar sx={{ 
                      bgcolor: theme.palette.primary.main, 
                      width: 36, 
                      height: 36,
                      mr: 1.5
                    }}>
                      {(selectedAppointment["Nombre(s)"]?.charAt(0) || '') + (selectedAppointment.Apellidos?.charAt(0) || '')}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>
                        {selectedAppointment["Nombre(s)"]} {selectedAppointment.Apellidos}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {selectedAppointment.DNI || 'Sin DNI'}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Divider />
                  
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CalendarTodayIcon sx={{ fontSize: 18, mr: 1.5, color: theme.palette.info.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Fecha
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {formatDate(selectedAppointment.dia_cita)}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <AccessTimeIcon sx={{ fontSize: 18, mr: 1.5, color: theme.palette.info.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Hora
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {formatTime(selectedAppointment.inicio_cita)}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocalHospitalIcon sx={{ fontSize: 18, mr: 1.5, color: theme.palette.success.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Tratamiento
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {selectedAppointment["Tratamiento de Interés"] || 'No especificado'}
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <EmailIcon sx={{ fontSize: 18, mr: 1.5, color: theme.palette.primary.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Correo
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                        {selectedAppointment.Correo || 'No especificado'}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={8} sx={{ p: 3 }}>
                {/* Resto del contenido del historial */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography 
                    variant="subtitle1" 
                    gutterBottom 
                    sx={{ 
                      fontWeight: 'bold', 
                      display: 'flex', 
                      alignItems: 'center',
                      color: theme.palette.primary.main,
                      mb: 0
                    }}
                  >
                    <MedicalInformationIcon sx={{ mr: 1 }} />
                    Historial Médico
                  </Typography>
                  
                  <Chip 
                    label={`${historialEntries.length} ${historialEntries.length === 1 ? 'entrada' : 'entradas'}`}
                    color="primary"
                    size="small"
                  />
                </Box>
                
                {/* Mensaje informativo sobre el proceso */}
                <Paper 
                  variant="outlined" 
                  sx={{ 
                    p: 2, 
                    mb: 3, 
                    bgcolor: alpha(theme.palette.warning.light, 0.1),
                    border: `1px solid ${alpha(theme.palette.warning.main, 0.3)}`,
                    borderLeft: `4px solid ${theme.palette.warning.main}`
                  }}
                >
                  <Typography variant="subtitle2" sx={{ color: theme.palette.warning.dark, mb: 1 }}>
                    Proceso de guardado en dos pasos:
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    1. Añada una o más entradas usando el formulario de abajo
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 0.5 }}>
                    2. Una vez terminado, presione el botón "Guardar Historial" para guardar todos los cambios
                  </Typography>
                  <Typography variant="body2" sx={{ fontStyle: 'italic', fontSize: '0.8rem', mt: 1 }}>
                    ⚠️ Los archivos y entradas no se guardarán definitivamente hasta presionar "Guardar Historial".
                  </Typography>
                </Paper>
                
                {/* Timeline de entradas de historial */}
                <Paper variant="outlined" sx={{ 
                  p: 0, 
                  mb: 3, 
                  height: 'auto',
                  maxHeight: '350px', 
                  overflow: 'auto',
                  ...(historialEntries.length === 0 ? { 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center',
                    p: 3 
                  } : {})
                }}>
                  {historialEntries.length > 0 ? (
                    <Box sx={{ p: 2 }}>
                      {historialEntries.map((entry, index) => {
                        const isExpanded = expandedEntry === index;
                        let title = "";
                        let content = "";
                        
                        // Extraer título del entry
                        if (typeof entry === 'object' && entry !== null) {
                          if (entry.title) {
                            title = String(entry.title);
                          }
                          if (entry.content) {
                            content = String(entry.content);
                          }
                        } else if (typeof entry === 'string') {
                          try {
                            const parsed = JSON.parse(entry);
                            if (parsed && typeof parsed === 'object') {
                              title = parsed.title || "";
                              content = parsed.content || "";
                            } else {
                              content = entry;
                            }
                          } catch (e) {
                            content = entry;
                          }
                        }
                        
                        // Si el título sigue siendo un JSON, intentar extraerlo
                        if (typeof title === 'string' && title.includes('{')) {
                          try {
                            const parsed = JSON.parse(title);
                            title = parsed.title || `Entrada ${index + 1}`;
                          } catch (e) {
                            // Usar el valor actual
                          }
                        }
                        
                        // Si el contenido sigue siendo un JSON, intentar extraerlo
                        if (typeof content === 'string' && content.includes('{')) {
                          try {
                            const parsed = JSON.parse(content);
                            content = parsed.content || "";
                          } catch (e) {
                            // Usar el valor actual
                          }
                        }
                        
                        // Si no hay título, usar un valor predeterminado
                        if (!title) {
                          title = `Entrada ${index + 1}`;
                        }
                        
                        return (
                          <Box 
                            key={index} 
                            sx={{ 
                              mb: 2, 
                              border: '1px solid',
                              borderColor: 'divider',
                              borderRadius: 1,
                              overflow: 'hidden',
                              backgroundColor: 'background.paper'
                            }}
                          >
                            <Box 
                              onClick={() => toggleExpandEntry(index)}
                              sx={{ 
                                p: 2,
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                borderLeft: `4px solid ${theme.palette.primary.main}`,
                                '&:hover': {
                                  backgroundColor: alpha(theme.palette.primary.main, 0.05)
                                }
                              }}
                            >
                              <Box sx={{ 
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                              }}>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontSize: '1rem',
                                    fontWeight: 'bold',
                                    color: 'primary.main'
                                  }}
                                >
                                  {title}
                                </Typography>
                                
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  <Tooltip title={formatFullDate(entry.date)}>
                                    <Typography 
                                      variant="caption" 
                                      color="text.secondary" 
                                      sx={{ 
                                        mr: 1,
                                        display: 'flex',
                                        alignItems: 'center'
                                      }}
                                    >
                                      <AccessTimeIcon sx={{ fontSize: 14, mr: 0.5 }} />
                                      {formatRelativeDate(entry.date)}
                                    </Typography>
                                  </Tooltip>
                                  
                                  <IconButton
                                    size="small"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRemoveHistorialEntry(index);
                                    }}
                                    sx={{ color: 'error.main' }}
                                  >
                                    <DeleteIcon fontSize="small" />
                                  </IconButton>
                                </Box>
                              </Box>
                              
                              {/* Previsualización del contenido cuando no está expandido */}
                              {!isExpanded && (
                                <>
                                  {content && (
                                    <Typography
                                      variant="body2"
                                      color="text.secondary"
                                      sx={{
                                        mt: 1,
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical'
                                      }}
                                    >
                                      {content}
                                    </Typography>
                                  )}
                                </>
                              )}
                              
                              {/* Icono de expandir/contraer */}
                              <Box sx={{ textAlign: 'center', mt: 1 }}>
                                {isExpanded ? 
                                  <ExpandLessIcon fontSize="small" color="action" /> : 
                                  <ExpandMoreIcon fontSize="small" color="action" />
                                }
                              </Box>
                            </Box>
                            
                            {/* Contenido completo cuando está expandido */}
                            {isExpanded && (
                              <Box sx={{ 
                                p: 2, 
                                backgroundColor: alpha(theme.palette.primary.main, 0.05),
                                borderTop: '1px solid',
                                borderTopColor: 'divider'
                              }}>
                                <Box 
                                  sx={{ 
                                    display: 'flex',
                                    justifyContent: 'flex-end',
                                    mb: 2
                                  }}
                                >
                                  <Typography 
                                    variant="caption" 
                                    color="text.secondary"
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      fontStyle: 'italic'
                                    }}
                                  >
                                    <CalendarTodayIcon sx={{ fontSize: 14, mr: 0.5 }} />
                                    Creado el {formatFullDate(entry.date)}
                                  </Typography>
                                </Box>
                                <Typography 
                                  variant="body1" 
                                  sx={{ 
                                    whiteSpace: 'pre-line',
                                    mb: (entry.file || entry.image) ? 2 : 0
                                  }}
                                >
                                  {content}
                                </Typography>
                                
                                {/* Mostrar archivo adjunto usando el nuevo componente */}
                                {(entry.file || entry.image) && (
                                  <AttachmentBadge entry={entry} />
                                )}
                              </Box>
                            )}
                          </Box>
                        );
                      })}
                    </Box>
                  ) : (
                    <Typography color="text.secondary" variant="body2">
                      No hay entradas de historial. Añada una nueva entrada a continuación.
                    </Typography>
                  )}
                </Paper>
                
                {/* Formulario para añadir nueva entrada */}
                <Box sx={{ 
                  p: 2, 
                  bgcolor: alpha(theme.palette.background.default, 0.5), 
                  borderRadius: 1,
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.05)}`
                }}>
                  <Typography 
                    variant="subtitle2" 
                    gutterBottom 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      borderBottom: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                      pb: 1,
                      mb: 2 
                    }}
                  >
                    <CheckCircleOutlineIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
                    Añadir nueva entrada de historial
                  </Typography>
                  
                  <TextField
                    fullWidth
                    size="small"
                    label="Título"
                    variant="outlined"
                    value={newHistorialTitle}
                    onChange={handleHistorialTitleChange}
                    placeholder="Ej: Control mensual, Aplicación de tratamiento, etc."
                    sx={{ 
                      mb: 2,
                      '& .MuiOutlinedInput-root': {
                        '&:hover fieldset': {
                          borderColor: theme.palette.primary.main,
                        },
                      } 
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <TitleIcon fontSize="small" color="primary" />
                        </InputAdornment>
                      ),
                    }}
                  />
                  
                  <TextField
                    fullWidth
                    multiline
                    minRows={3}
                    maxRows={5}
                    variant="outlined"
                    value={newHistorialContent}
                    onChange={handleHistorialContentChange}
                    placeholder="Describa el procedimiento realizado, resultados obtenidos, recomendaciones, etc."
                    sx={{
                      mb: 2,
                      '& .MuiOutlinedInput-root': {
                        '&:hover fieldset': {
                          borderColor: theme.palette.primary.main,
                        },
                      } 
                    }}
                    InputProps={{
                      sx: { fontFamily: 'inherit' }
                    }}
                  />
                  
                  <TextField
                    fullWidth
                    size="small"
                    label="Enlace externo (opcional)"
                    variant="outlined" 
                    value={newHistorialLink}
                    onChange={e => setNewHistorialLink(e.target.value)}
                    placeholder="https://..."
                    sx={{ mb: 2 }}
                  />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    {renderAddEntryButton()}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          ) : (
            <Typography>No se seleccionó ninguna cita para editar</Typography>
          )}
        </DialogContent>
        
        <DialogActions sx={{ p: 2, bgcolor: alpha(theme.palette.background.default, 0.7) }}>
          <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <Typography 
              variant="body2" 
              color="error.main" 
              sx={{ fontWeight: 'medium', mb: 1.5, display: 'flex', alignItems: 'center' }}
            >
              <SaveIcon sx={{ mr: 0.5, fontSize: 18 }} />
              Para guardar definitivamente los cambios, presione el botón "Guardar Historial"
            </Typography>
            
            <Box>
              <Button 
                onClick={handleCloseForm} 
                variant="outlined" 
                startIcon={<CloseIcon />}
                sx={{ mr: 2 }}
              >
                Cancelar
              </Button>
              <Button 
                onClick={handleSubmitHistorial} 
                variant="contained" 
                color="primary"
                startIcon={<SaveIcon />}
                disabled={!selectedAppointment}
                sx={{ 
                  borderRadius: '20px',
                  px: 3,
                  py: 1,
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                Guardar Historial
              </Button>
            </Box>
          </Box>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* Menú contextual para opciones */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        keepMounted={true}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={handleViewDetails}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Ver Detalles</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleEditClick(selectedActionAppointment)}>
          <ListItemIcon>
            <EditIcon fontSize="small" color="primary" />
          </ListItemIcon>
          <ListItemText primary="Editar Información" />
        </MenuItem>
        <MenuItem onClick={handleConfirmDelete}>
          <ListItemIcon>
            <DeleteForeverIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText primary="Eliminar Paciente" sx={{ color: 'error.main' }} />
        </MenuItem>
      </Menu>

      {/* Diálogo de confirmación para eliminar */}
      <Dialog
        open={confirmDeleteOpen}
        onClose={handleCancelDelete}
        maxWidth="sm"
        PaperProps={{
          sx: { borderRadius: 2 }
        }}
      >
        <DialogTitle sx={{ bgcolor: 'error.main', color: 'white' }}>
          Confirmar Eliminación
        </DialogTitle>
        <DialogContent sx={{ mt: 2, p: 3 }}>
          <Typography variant="h6" gutterBottom>
            ¿Está seguro que desea eliminar este paciente?
          </Typography>
          {selectedActionAppointment && (
            <Box sx={{ mt: 2, p: 2, bgcolor: alpha(theme.palette.error.light, 0.1), borderRadius: 1 }}>
              <Typography><strong>Nombre:</strong> {selectedActionAppointment["Nombre(s)"]} {selectedActionAppointment.Apellidos}</Typography>
              <Typography><strong>DNI:</strong> {selectedActionAppointment.DNI || 'No especificado'}</Typography>
            </Box>
          )}
          <Typography color="error" sx={{ mt: 2 }}>
            Esta acción no se puede deshacer y eliminará todos los datos asociados.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCancelDelete} variant="outlined">
            Cancelar
          </Button>
          <Button 
            onClick={handleDeleteAppointment} 
            variant="contained" 
            color="error"
            startIcon={<DeleteForeverIcon />}
          >
            Confirmar Eliminación
          </Button>
        </DialogActions>
      </Dialog>

      {/* Diálogo para editar información */}
      <Dialog
        open={confirmEditOpen}
        onClose={handleCancelEdit}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 }
        }}
      >
        <DialogTitle sx={{ bgcolor: theme.palette.primary.main, color: 'white' }}>
          Editar Información del Paciente
        </DialogTitle>
        <DialogContent sx={{ mt: 2, p: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Nombre(s)"
                fullWidth
                value={editFormData.nombre || ''}
                onChange={(e) => handleEditFormChange('nombre', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Apellidos"
                fullWidth
                value={editFormData.apellidos || ''}
                onChange={(e) => handleEditFormChange('apellidos', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="DNI"
                fullWidth
                value={editFormData.dni || ''}
                onChange={(e) => handleEditFormChange('dni', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Correo Electrónico"
                type="email"
                fullWidth
                value={editFormData.correo || ''}
                onChange={(e) => handleEditFormChange('correo', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Teléfono"
                fullWidth
                value={editFormData.telefono || ''}
                onChange={(e) => handleEditFormChange('telefono', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Autocomplete
                options={treatmentOptions}
                value={editFormData.tratamiento || ''}
                onChange={(_, value) => handleEditFormChange('tratamiento', value || '')}
                renderInput={(params) => (
                  <TextField {...params} label="Tratamiento de Interés" variant="outlined" margin="normal" fullWidth />
                )}
                freeSolo
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Duración (minutos)"
                type="number"
                fullWidth
                value={editFormData.duracion ?? 60}
                onChange={e => handleEditFormChange('duracion', e.target.value)}
                margin="normal"
                variant="outlined"
                inputProps={{ min: 1, max: 480 }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Hora de Cita"
                type="time"
                fullWidth
                value={editFormData.inicio_cita || ''}
                onChange={e => handleEditFormChange('inicio_cita', e.target.value)}
                margin="normal"
                variant="outlined"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Fecha de Cita"
                type="date"
                fullWidth
                value={editFormData.dia_cita || ''}
                onChange={e => handleEditFormChange('dia_cita', e.target.value)}
                margin="normal"
                variant="outlined"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCancelEdit} variant="outlined">
            Cancelar
          </Button>
          <Button 
            onClick={handleSaveEdit} 
            variant="contained" 
            color="primary"
            startIcon={<SaveIcon />}
          >
            Guardar Cambios
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal para agregar nuevo paciente */}
      <Dialog open={addPatientOpen} onClose={handleCloseAddPatient} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ bgcolor: theme.palette.primary.main, color: 'white' }}>
          Agregar Nuevo Paciente
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Nombre(s)"
                fullWidth
                value={newPatientData.nombre}
                onChange={e => handleNewPatientChange('nombre', e.target.value)}
                margin="normal"
                variant="outlined"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Apellidos"
                fullWidth
                value={newPatientData.apellidos}
                onChange={e => handleNewPatientChange('apellidos', e.target.value)}
                margin="normal"
                variant="outlined"
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="DNI"
                fullWidth
                value={newPatientData.dni}
                onChange={e => handleNewPatientChange('dni', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Correo Electrónico"
                type="email"
                fullWidth
                value={newPatientData.correo}
                onChange={e => handleNewPatientChange('correo', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Teléfono"
                fullWidth
                value={newPatientData.telefono}
                onChange={e => handleNewPatientChange('telefono', e.target.value)}
                margin="normal"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel id="tratamiento-label">Tratamiento de Interés</InputLabel>
                <Select
                  labelId="tratamiento-label"
                  value={newPatientData.tratamiento}
                  label="Tratamiento de Interés"
                  onChange={e => handleNewPatientChange('tratamiento', e.target.value)}
                >
                  {treatmentOptions.map(opt => (
                    <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Fecha de Cita"
                type="date"
                fullWidth
                value={newPatientData.dia_cita}
                onChange={e => handleNewPatientChange('dia_cita', e.target.value)}
                margin="normal"
                variant="outlined"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Hora de Cita"
                type="time"
                fullWidth
                value={newPatientData.inicio_cita}
                onChange={e => handleNewPatientChange('inicio_cita', e.target.value)}
                margin="normal"
                variant="outlined"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Duración (minutos)"
                type="number"
                fullWidth
                value={newPatientData.duracion}
                onChange={e => handleNewPatientChange('duracion', e.target.value)}
                margin="normal"
                variant="outlined"
                inputProps={{ min: 1, max: 480 }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseAddPatient} variant="outlined">
            Cancelar
          </Button>
          <Button 
            onClick={handleAddPatient} 
            variant="contained" 
            color="primary"
            startIcon={<SaveIcon />}
            disabled={addingPatient}
          >
            {addingPatient ? 'Guardando...' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}; 