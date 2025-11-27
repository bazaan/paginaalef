import React, { useState, useEffect, useMemo } from 'react';
import { 
  Box, 
  Button, 
  Typography, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField, 
  CircularProgress,
  Snackbar,
  Alert,
  IconButton,
  Paper,
  InputBase,
  Divider,
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  CardHeader,
  Avatar,
  Tooltip,
  Skeleton,
  Fade,
  Badge,
  Zoom,
  ListItemIcon,
  ListItemText,
  MenuItem,
  useTheme
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Tratamiento } from '../../types/database';
import { tratamientosService } from '../../services/databaseService';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import HealingIcon from '@mui/icons-material/Healing';
import WarningIcon from '@mui/icons-material/Warning';
import FavoriteIcon from '@mui/icons-material/Favorite';
import RestoreIcon from '@mui/icons-material/Restore';
import InfoIcon from '@mui/icons-material/Info';
import CloseIcon from '@mui/icons-material/Close';
import FilterListIcon from '@mui/icons-material/FilterList';

// Definir categorías y colores - Categorías específicas médicas
const CATEGORIAS = {
  'cirugía': { color: '#D50000', icon: <LocalHospitalIcon /> },     // Rojo para cirugías
  'inyección': { color: '#2962FF', icon: <HealingIcon /> },         // Azul para inyecciones
  'consulta': { color: '#00C853', icon: <MedicalServicesIcon /> },  // Verde para consultas
  'terapia': { color: '#6200EA', icon: <FavoriteIcon /> },          // Púrpura para terapias
  'laboratorio': { color: '#00B8D4', icon: <InfoIcon /> },          // Cyan para análisis
  'imagenología': { color: '#FF6D00', icon: <WarningIcon /> },      // Naranja para rayos X, etc.
  'dental': { color: '#C51162', icon: <MedicalServicesIcon /> },    // Rosa para procedimientos dentales
  'default': { color: '#546E7A', icon: <MedicalServicesIcon /> }    // Gris azulado para otros
};

// Paleta de colores vibrantes para tratamientos sin categoría
const VIBRANT_COLORS = [
  '#f50057', // Rosa vibrante
  '#d500f9', // Púrpura vibrante 
  '#651fff', // Índigo vibrante
  '#2979ff', // Azul vibrante
  '#00b0ff', // Azul claro vibrante
  '#00e5ff', // Cyan vibrante
  '#1de9b6', // Verde teal vibrante
  '#00c853', // Verde vibrante
  '#aeea00', // Lima vibrante
  '#ffd600', // Amarillo vibrante
  '#ffab00', // Ámbar vibrante
  '#ff6d00', // Naranja vibrante
  '#ff3d00'  // Naranja oscuro vibrante
];

// Lista de categorías disponibles para selección
const CATEGORIAS_LISTA = [
  { value: 'cirugía', label: 'Cirugía' },
  { value: 'inyección', label: 'Inyección' },
  { value: 'consulta', label: 'Consulta' },
  { value: 'terapia', label: 'Terapia' },
  { value: 'laboratorio', label: 'Laboratorio' },
  { value: 'imagenología', label: 'Imagenología' },
  { value: 'dental', label: 'Dental' }
];

const Treatments = () => {
  const theme = useTheme();
  const [treatments, setTreatments] = useState<Tratamiento[]>([]);
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState<Tratamiento | null>(null);
  const [formData, setFormData] = useState<Partial<Tratamiento>>({
    Tratamiento: '',
    Descripción: '',
    Costo: 0,
    Duración: '',
    Beneficios: '',
    Tiempo_recuperación: '',
    categoria: 'consulta' // Valor predeterminado
  });
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [benefitsDialog, setBenefitsDialog] = useState<{open: boolean, content: string}>({
    open: false,
    content: ''
  });
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  // Estado para el diálogo de detalles completos del tratamiento
  const [detailsDialog, setDetailsDialog] = useState<{open: boolean, treatment: Tratamiento | null}>({
    open: false,
    treatment: null
  });
  // Nuevo estado para filtro de categoría
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  // Cargar tratamientos
  const loadTreatments = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tratamientosService.getAll();
      
      // Debug: revisar los datos recibidos
      console.log('Datos recibidos de tratamientos:', data);
      
      // Cargar categorías almacenadas previamente
      let storedCategories: Record<string, string> = {};
      try {
        storedCategories = JSON.parse(localStorage.getItem('treatmentCategories') || '{}');
        console.log('Categorías cargadas desde localStorage:', storedCategories);
      } catch (e) {
        console.error('Error al cargar categorías almacenadas:', e);
      }
      
      // Asegurarse que los costos sean números
      const dataWithCorrectCosts = data.map(treatment => ({
        ...treatment,
        Costo: typeof treatment.Costo === 'string' 
          ? parseFloat(treatment.Costo) 
          : (typeof treatment.Costo === 'number' ? treatment.Costo : 0)
      }));
      
      // Debug: revisar los costos procesados
      console.log('Costos procesados:', dataWithCorrectCosts.map(t => ({ 
        nombre: t.Tratamiento, 
        costo: t.Costo, 
        tipo: typeof t.Costo 
      })));
      
      // Asignar y almacenar categorías automáticamente si no tienen
      // Como categoría es solo visual, las mantenemos en el frontend
      const enhancedData = dataWithCorrectCosts.map(treatment => {
        // Primero intentar usar una categoría almacenada previamente
        if (treatment.Tratamiento && storedCategories[treatment.Tratamiento]) {
          // Imprimir depuración para ver qué categoría se está asignando desde localStorage
          console.log(`Asignando categoría desde localStorage para ${treatment.Tratamiento}:`, storedCategories[treatment.Tratamiento]);
          treatment.categoria = storedCategories[treatment.Tratamiento];
        }
        else if (!treatment.categoria) {
          const treatmentName = treatment.Tratamiento || '';
          const description = treatment.Descripción || '';
          
          // Asignar categoría según palabras clave en el nombre o descripción
          if (treatmentName.includes('cirug') || treatmentName.includes('operac') || 
              description.includes('cirug') || description.includes('operac') || 
              treatmentName.includes('extrac') || description.includes('corte')) {
            treatment.categoria = 'cirugía';
          } 
          else if (treatmentName.includes('inyec') || treatmentName.includes('vacun') || 
                  description.includes('inyec') || description.includes('intravenosa') || 
                  description.includes('intramuscular')) {
            treatment.categoria = 'inyección';
          }
          else if (treatmentName.includes('consult') || treatmentName.includes('revis') || 
                  treatmentName.includes('diagnós') || description.includes('valora')) {
            treatment.categoria = 'consulta';
          }
          else if (treatmentName.includes('terap') || treatmentName.includes('masaj') || 
                  treatmentName.includes('rehab') || description.includes('terap')) {
            treatment.categoria = 'terapia';
          }
          else if (treatmentName.includes('análisis') || treatmentName.includes('laboratorio') || 
                  treatmentName.includes('sangre') || treatmentName.includes('muestra')) {
            treatment.categoria = 'laboratorio';
          }
          else if (treatmentName.includes('rayo') || treatmentName.includes('radiograf') || 
                  treatmentName.includes('resonancia') || treatmentName.includes('tomograf') ||
                  treatmentName.includes('ecograf') || treatmentName.includes('imagen')) {
            treatment.categoria = 'imagenología';
          }
          else if (treatmentName.includes('dental') || treatmentName.includes('diente') || 
                  treatmentName.includes('muela') || treatmentName.includes('endodon')) {
            treatment.categoria = 'dental';
          }
          else {
            // Asignar categorías de forma distribuida para tener variedad
            const categories = Object.keys(CATEGORIAS).filter(cat => cat !== 'default');
            const randomIndex = Math.floor(Math.abs(hashCode(treatment.Tratamiento || '')) % categories.length);
            treatment.categoria = categories[randomIndex];
          }

          // Almacenar la asignación de categoría en localStorage para mantener consistencia
          try {
            storedCategories[treatment.Tratamiento] = treatment.categoria;
            localStorage.setItem('treatmentCategories', JSON.stringify(storedCategories));
          } catch (e) {
            console.error('Error al almacenar categoría en localStorage:', e);
          }
        }
        return treatment;
      });
      
      setTreatments(enhancedData);
    } catch (error: any) {
      console.error('Error al cargar tratamientos:', error);
      setError(error.message || 'Error al cargar los tratamientos');
    } finally {
      setLoading(false);
      setIsInitialLoad(false);
    }
  };

  // Función hash para distribuir tratamientos uniformemente entre categorías
  const hashCode = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return hash;
  };

  // Cargar categorías almacenadas al iniciar
  useEffect(() => {
    // Cargar tratamientos
    loadTreatments();
    
    // Intentar recuperar categorías del localStorage
    try {
      const storedCategories = JSON.parse(localStorage.getItem('treatmentCategories') || '{}');
      console.log('Categorías almacenadas:', storedCategories);
    } catch (e) {
      console.error('Error al recuperar categorías de localStorage:', e);
    }
  }, []);

  // Filtrar tratamientos según la búsqueda y categoría
  const filteredTreatments = useMemo(() => {
    return treatments.filter(t => {
      const matchesSearch = t.Tratamiento?.toLowerCase().includes(search.toLowerCase()) || 
                           t.Descripción?.toLowerCase().includes(search.toLowerCase());
      
      const matchesCategory = categoryFilter === null || t.categoria === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });
  }, [treatments, search, categoryFilter]);

  // Obtener categorías únicas de los tratamientos
  const uniqueCategories = useMemo(() => {
    const categories = treatments
      .map(t => t.categoria)
      .filter((c): c is string => c !== undefined && c !== null && c !== '');
    
    return [...new Set(categories)];
  }, [treatments]);

  // Limpiar el formulario
  const resetForm = () => {
    setFormData({
      Tratamiento: '',
      Descripción: '',
      Costo: 0,
      Duración: '',
      Beneficios: '',
      Tiempo_recuperación: '',
      categoria: 'consulta' // Valor predeterminado
    });
  };

  // Manejar apertura del formulario
  const handleOpen = (treatment?: Tratamiento) => {
    if (treatment) {
      setSelectedTreatment(treatment);
      setFormData({
        Tratamiento: treatment.Tratamiento || '',
        Descripción: treatment.Descripción || '',
        Costo: treatment.Costo || 0,
        Duración: treatment.Duración || '',
        Beneficios: treatment.Beneficios || '',
        Tiempo_recuperación: treatment.Tiempo_recuperación || '',
        categoria: treatment.categoria || 'consulta'
      });
      console.log('Abriendo formulario de edición con categoría:', treatment.categoria);
    } else {
      setSelectedTreatment(null);
      resetForm();
    }
    setOpenDialog(true);
  };

  // Actualizar el estado del formulario
  const handleChange = (e: React.ChangeEvent<HTMLInputElement> | any) => {
    const { name, value } = e.target;
    
    // Manejo especial para el campo de costo
    if (name === 'Costo') {
      // Permitir solo entrada numérica con decimales
      if (value === '' || /^\d*\.?\d*$/.test(value)) {
        const numberValue = value === '' ? 0 : parseFloat(value);
        console.log('Valor de costo convertido:', numberValue, typeof numberValue);
        setFormData(prev => ({
          ...prev,
          [name]: numberValue
        }));
      }
    } 
    // Manejo especial para categoría
    else if (name === 'categoria') {
      console.log('Cambiando categoría a:', value);
      setFormData(prev => ({
        ...prev,
        categoria: value
      }));
      
      // Si estamos editando un tratamiento, actualizamos la categoría en localStorage inmediatamente
      if (selectedTreatment && selectedTreatment.Tratamiento) {
        try {
          const storedCategories = JSON.parse(localStorage.getItem('treatmentCategories') || '{}');
          storedCategories[selectedTreatment.Tratamiento] = value;
          localStorage.setItem('treatmentCategories', JSON.stringify(storedCategories));
          console.log('Categoría actualizada en localStorage (durante edición):', storedCategories);
        } catch (e) {
          console.error('Error al actualizar categoría en localStorage durante edición:', e);
        }
      }
    }
    else {
      // Para otros campos
      console.log(`Cambiando campo ${name} a:`, value);
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Limpiar errores cuando el usuario escribe
    if (error) setError(null);
  };

  // Validar formulario
  const validateForm = () => {
    if (!formData.Tratamiento?.trim()) {
      setError('El nombre del tratamiento es obligatorio');
      return false;
    }
    
    if (formData.Costo !== undefined && formData.Costo < 0) {
      setError('El costo no puede ser negativo');
      return false;
    }
    
    // Asegurar que hay una categoría seleccionada
    if (!formData.categoria) {
      // Asignar categoría por defecto si no hay una
      setFormData(prev => ({
        ...prev,
        categoria: 'consulta'
      }));
    }
    
    return true;
  };

  // Enviar formulario de creación/edición
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Construir el objeto a enviar a Supabase SIN el campo categoria
      const { categoria, ...treatmentDataToSend } = {
        Tratamiento: formData.Tratamiento || '',
        Descripción: formData.Descripción || '',
        Costo: typeof formData.Costo === 'number' ? formData.Costo : parseFloat(String(formData.Costo || 0)),
        Duración: formData.Duración || '',
        Beneficios: formData.Beneficios || '',
        Tiempo_recuperación: formData.Tiempo_recuperación || ''
      };
      
      console.log('Enviando tratamiento SIN categoria:', treatmentDataToSend);
      
      if (selectedTreatment) {
        // Verificar si el nombre cambió
        const nombreAnterior = selectedTreatment.Tratamiento;
        const nombreNuevo = formData.Tratamiento;
        
        if (nombreAnterior !== nombreNuevo) {
          // Si el nombre cambió, eliminamos el tratamiento anterior y creamos uno nuevo
          await tratamientosService.delete(nombreAnterior);
          await tratamientosService.create(treatmentDataToSend);
          
          // Actualizar las categorías almacenadas en localStorage
          try {
            const storedCategories = JSON.parse(localStorage.getItem('treatmentCategories') || '{}');
            // Eliminar la entrada antigua y crear una nueva
            if (storedCategories[nombreAnterior]) {
              delete storedCategories[nombreAnterior];
            }
            storedCategories[nombreNuevo] = formData.categoria;
            localStorage.setItem('treatmentCategories', JSON.stringify(storedCategories));
            console.log('Categoría actualizada en localStorage después de cambio de nombre:', storedCategories);
          } catch (e) {
            console.error('Error al actualizar categoría en localStorage:', e);
          }
          
          setSuccess(`Tratamiento "${nombreAnterior}" actualizado a "${nombreNuevo}" correctamente`);
        } else {
          // Si el nombre no cambió, actualizar normalmente
          await tratamientosService.update(treatmentDataToSend);
          
          // Actualizar la categoría en localStorage
          try {
            const storedCategories = JSON.parse(localStorage.getItem('treatmentCategories') || '{}');
            storedCategories[formData.Tratamiento] = formData.categoria;
            localStorage.setItem('treatmentCategories', JSON.stringify(storedCategories));
            console.log('Categoría actualizada en localStorage:', storedCategories);
          } catch (e) {
            console.error('Error al actualizar categoría en localStorage:', e);
          }
          
          setSuccess(`Tratamiento "${formData.Tratamiento}" actualizado correctamente`);
        }
      } else {
        // Crear nuevo tratamiento
        await tratamientosService.create(treatmentDataToSend);
        
        // Almacenar la categoría en localStorage para el nuevo tratamiento
        try {
          const storedCategories = JSON.parse(localStorage.getItem('treatmentCategories') || '{}');
          storedCategories[formData.Tratamiento] = formData.categoria;
          localStorage.setItem('treatmentCategories', JSON.stringify(storedCategories));
          console.log('Categoría almacenada en localStorage:', storedCategories);
        } catch (e) {
          console.error('Error al almacenar categoría en localStorage:', e);
        }
        
        setSuccess(`Tratamiento "${formData.Tratamiento}" creado correctamente`);
      }
      
      // Recargar lista de tratamientos
      await loadTreatments();
      handleClose();
    } catch (error: any) {
      console.error('Error al guardar tratamiento:', error);
      setError(error.message || 'Error al guardar el tratamiento');
    } finally {
      setLoading(false);
    }
  };

  // Cerrar el diálogo
  const handleClose = () => {
    setOpenDialog(false);
    setError(null);
    // Pequeño retraso para mejorar la experiencia de usuario
    setTimeout(() => {
      resetForm();
      setSelectedTreatment(null);
    }, 300);
  };

  // Abrir diálogo de detalles completos del tratamiento
  const handleOpenDetails = (treatment: Tratamiento) => {
    setDetailsDialog({
      open: true,
      treatment: treatment
    });
  };

  // Cerrar diálogo de detalles completos
  const handleCloseDetails = () => {
    setDetailsDialog({
      open: false,
      treatment: null
    });
  };

  // Abrir diálogo de beneficios
  const handleOpenBenefits = (treatment: Tratamiento) => {
    setBenefitsDialog({
      open: true,
      content: treatment.Beneficios || 'No hay beneficios registrados para este tratamiento.'
    });
    setSelectedTreatment(treatment);
  };

  // Cerrar diálogo de beneficios
  const handleCloseBenefits = () => {
    setBenefitsDialog({
      open: false,
      content: ''
    });
  };

  // Abrir diálogo de confirmación de eliminación
  const handleOpenDelete = (treatment: Tratamiento) => {
    setSelectedTreatment(treatment);
    setOpenDeleteDialog(true);
  };

  // Cerrar diálogo de confirmación de eliminación
  const handleCloseDelete = () => {
    setOpenDeleteDialog(false);
    setSelectedTreatment(null);
  };

  // Eliminar tratamiento
  const handleDelete = async () => {
    if (!selectedTreatment) return;
    
    setLoading(true);
    setError(null);
    
    try {
      await tratamientosService.delete(selectedTreatment.Tratamiento);
      setSuccess(`Tratamiento "${selectedTreatment.Tratamiento}" eliminado correctamente`);
      await loadTreatments();
      handleCloseDelete();
    } catch (error: any) {
      console.error('Error al eliminar tratamiento:', error);
      setError(error.message || 'Error al eliminar el tratamiento');
    } finally {
      setLoading(false);
    }
  };

  // Manejar el evento de tecla Enter en la búsqueda
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setSearch('');
    }
  };

  // Obtener color para una categoría
  const getCategoryColor = (category?: string) => {
    return CATEGORIAS[category as keyof typeof CATEGORIAS]?.color || CATEGORIAS.default.color;
  };

  // Obtener icono para una categoría
  const getCategoryIcon = (category?: string) => {
    return CATEGORIAS[category as keyof typeof CATEGORIAS]?.icon || CATEGORIAS.default.icon;
  };

  // Generar un color para un tratamiento basado en su nombre si no tiene categoría
  const getRandomColor = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return VIBRANT_COLORS[Math.abs(hash) % VIBRANT_COLORS.length];
  };

  // Crear iniciales para avatar
  const getInitials = (name: string) => {
    if (!name) return 'T';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Renderizar esqueletos de carga
  const renderSkeletons = () => {
    return Array(6).fill(0).map((_, index) => (
      <Grid item key={`skeleton-${index}`} xs={12} sm={6} md={4}>
        <Card sx={{ 
          height: '100%', 
          display: 'flex', 
          flexDirection: 'column',
          borderRadius: 2,
          boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
        }}>
          <Box sx={{ height: '8px', width: '100%', mb: 1 }}>
            <Skeleton variant="rectangular" width="100%" height={8} />
          </Box>
          <CardHeader
            avatar={<Skeleton variant="circular" width={40} height={40} />}
            title={<Skeleton variant="text" width="80%" height={30} />}
            action={
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Skeleton variant="circular" width={24} height={24} />
                <Skeleton variant="circular" width={24} height={24} />
              </Box>
            }
          />
          <CardContent sx={{ pt: 1, flexGrow: 1 }}>
            <Skeleton variant="rectangular" width={100} height={30} sx={{ mb: 2, borderRadius: 1 }} />
            <Skeleton variant="text" width="100%" />
            <Skeleton variant="text" width="100%" />
            
            <Box sx={{ mt: 3 }}>
              <Skeleton variant="text" width="100%" height={30} />
              <Skeleton variant="text" width="100%" height={30} />
              <Skeleton variant="text" width="100%" height={30} />
            </Box>
          </CardContent>
          <Divider />
          <CardActions sx={{ justifyContent: 'flex-end', p: 1.5 }}>
            <Skeleton variant="rounded" width={120} height={32} />
          </CardActions>
        </Card>
      </Grid>
    ));
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" component="h1" sx={{ 
          background: 'linear-gradient(45deg, #2979ff 20%, #00c853 90%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold',
          textShadow: '0 1px 2px rgba(0,0,0,0.1)',
          fontSize: '1.8rem'
        }}>
          Tratamientos
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          {/* Buscador */}
          <Paper
            component="form"
            onSubmit={(e) => e.preventDefault()}
            sx={{ 
              p: '2px 4px', 
              display: 'flex', 
              alignItems: 'center', 
              width: 300,
              borderRadius: 30,
              boxShadow: '0 3px 5px rgba(0,0,0,0.1)'
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1 }}
              placeholder="Buscar tratamientos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              inputProps={{ 'aria-label': 'buscar tratamientos' }}
            />
            {search ? (
              <IconButton 
                type="button" 
                size="small"
                aria-label="limpiar búsqueda" 
                onClick={() => setSearch('')}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            ) : null}
            <IconButton type="button" sx={{ p: '10px' }} aria-label="buscar">
              <SearchIcon />
            </IconButton>
          </Paper>
          
          {/* Botón para agregar */}
          <Tooltip title="Crear nuevo tratamiento" arrow>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpen()}
              sx={{ 
                borderRadius: 30,
                background: 'linear-gradient(45deg, #2979ff 30%, #00c853 90%)',
                boxShadow: '0 3px 10px rgba(41, 121, 255, 0.5)',
                color: 'white',
                fontWeight: 'bold',
                '&:hover': {
                  background: 'linear-gradient(45deg, #2979ff 20%, #00c853 80%)',
                  boxShadow: '0 5px 15px rgba(41, 121, 255, 0.7)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Nuevo Tratamiento
            </Button>
          </Tooltip>
        </Box>
      </Box>

      {/* Filtros por categoría - Versión mejorada */}
      <Paper elevation={3} sx={{ 
        mb: 4, 
        p: 2, 
        borderRadius: 2,
        background: 'linear-gradient(to right, rgba(250,250,250,0.9), rgba(255,255,255,0.95))'
      }}>
        <Typography variant="subtitle1" sx={{ 
          mb: 2, 
          fontWeight: 'bold', 
          color: '#424242',
          display: 'flex',
          alignItems: 'center'
        }}>
          <FilterListIcon sx={{ mr: 1, color: '#616161' }} />
          Filtrar por tipo de procedimiento
        </Typography>
        
        <Box sx={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: 1.5,
          justifyContent: 'center'
        }}>
          <Chip 
            label="Todos"
            icon={<MedicalServicesIcon />}
            onClick={() => setCategoryFilter(null)}
            variant={categoryFilter === null ? 'filled' : 'outlined'}
            sx={{ 
              fontWeight: 'bold',
              backgroundColor: categoryFilter === null ? '#424242' : 'transparent',
              color: categoryFilter === null ? 'white' : '#424242',
              borderColor: '#424242',
              py: 2.5,
              px: 1,
              '&:hover': { 
                backgroundColor: categoryFilter === null ? '#424242' : '#4242421a',
                boxShadow: '0 3px 8px rgba(0,0,0,0.2)', 
                transform: 'translateY(-2px)' 
              },
              transition: 'all 0.2s ease-in-out',
              '& .MuiChip-icon': { color: categoryFilter === null ? 'white' : '#424242' }
            }}
          />
          
          {uniqueCategories.map((category) => {
            const categoryColor = CATEGORIAS[category as keyof typeof CATEGORIAS]?.color || CATEGORIAS.default.color;
            const categoryIcon = CATEGORIAS[category as keyof typeof CATEGORIAS]?.icon || CATEGORIAS.default.icon;
            const categoryName = CATEGORIAS_LISTA.find(c => c.value === category)?.label || 
                                category.charAt(0).toUpperCase() + category.slice(1);
            const isSelected = categoryFilter === category;
            
            return (
              <Chip 
                key={category}
                label={categoryName}
                icon={React.cloneElement(categoryIcon as React.ReactElement, { 
                  sx: { color: isSelected ? 'white' : categoryColor } 
                })}
                onClick={() => setCategoryFilter(category)}
                variant={isSelected ? 'filled' : 'outlined'}
                sx={{ 
                  fontWeight: 'bold',
                  backgroundColor: isSelected ? categoryColor : 'transparent',
                  borderColor: categoryColor,
                  color: isSelected ? 'white' : categoryColor,
                  py: 2.5,
                  px: 1,
                  '&:hover': { 
                    backgroundColor: isSelected ? categoryColor : `${categoryColor}1a`,
                    boxShadow: `0 3px 8px ${categoryColor}80`,
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.2s ease-in-out'
                }}
              />
            );
          })}
        </Box>
        
        {categoryFilter && (
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
            <Button 
              size="small"
              variant="text" 
              startIcon={<CloseIcon />}
              onClick={() => setCategoryFilter(null)}
              sx={{ 
                color: '#757575',
                '&:hover': { color: '#424242' }
              }}
            >
              Limpiar filtro
            </Button>
          </Box>
        )}
        
        {/* Información del filtro actual */}
        {categoryFilter && (
          <Box sx={{ 
            mt: 2, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            backgroundColor: '#f5f5f5',
            borderRadius: 2,
            p: 1
          }}>
            {React.cloneElement(CATEGORIAS[categoryFilter as keyof typeof CATEGORIAS]?.icon as React.ReactElement, { 
              sx: { 
                mr: 1, 
                color: CATEGORIAS[categoryFilter as keyof typeof CATEGORIAS]?.color,
                filter: 'drop-shadow(0px 1px 1px rgba(0,0,0,0.2))'
              } 
            })}
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 'medium' }}>
              {filteredTreatments.length === 0 
                ? `No hay tratamientos en la categoría "${categoryFilter}"` 
                : `Mostrando ${filteredTreatments.length} tratamiento(s) de tipo "${CATEGORIAS_LISTA.find(c => c.value === categoryFilter)?.label || categoryFilter}"`}
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Información de resultados de búsqueda */}
      {search && (
        <Box sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            {filteredTreatments.length === 0 
              ? 'No se encontraron tratamientos para tu búsqueda' 
              : `Se encontraron ${filteredTreatments.length} tratamiento(s) para "${search}"`}
          </Typography>
          <IconButton 
            size="small" 
            color="primary" 
            sx={{ ml: 1 }}
            onClick={() => setSearch('')}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      )}

      {/* Vista en tarjetas */}
      <Grid container spacing={3}>
        {/* Estado de carga inicial */}
        {isInitialLoad ? (
          renderSkeletons()
        ) : filteredTreatments.length > 0 ? (
          // Tarjetas de tratamientos
          filteredTreatments.map((treatment) => {
            // Asignar color basado en la categoría, usando default si no existe
            const cardColor = treatment.categoria 
              ? CATEGORIAS[treatment.categoria as keyof typeof CATEGORIAS]?.color || CATEGORIAS.default.color
              : CATEGORIAS.default.color;
            // Mantener el iconToUse basado en categoría
            const iconToUse = getCategoryIcon(treatment.categoria);
            return (
              <Grid item key={treatment.Tratamiento} xs={12} sm={6} md={4}>
                <Zoom in={true} style={{ transitionDelay: '150ms' }}>
                  <Card 
                    sx={{ 
                      height: '100%', 
                      display: 'flex', 
                      flexDirection: 'column',
                      transition: 'all 0.3s',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: `0 12px 28px ${cardColor}80`,
                        '& .card-header': {
                          height: '12px',
                          background: `linear-gradient(45deg, ${cardColor} 30%, ${cardColor}DD 90%)`
                        }
                      },
                      overflow: 'hidden',
                      borderRadius: 2,
                      boxShadow: `0 6px 20px ${cardColor}40`,
                      border: `1px solid ${cardColor}40`,
                      position: 'relative',
                      cursor: 'pointer'
                    }}
                    onClick={() => handleOpenDetails(treatment)}
                  >
                    <Box 
                      className="card-header"
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '8px',
                        background: `linear-gradient(45deg, ${cardColor} 30%, ${cardColor}AA 90%)`,
                        transition: 'all 0.3s'
                      }}
                    />
                    <CardHeader
                      avatar={
                        <Avatar 
                          aria-label={`Avatar de ${treatment.Tratamiento}`} 
                          sx={{ 
                            background: `linear-gradient(45deg, ${cardColor} 30%, ${cardColor}AA 90%)`,
                            boxShadow: `0 3px 8px ${cardColor}70`,
                            fontWeight: 'bold',
                            color: 'white'
                          }}
                        >
                          {getInitials(treatment.Tratamiento)}
                        </Avatar>
                      }
                      title={treatment.Tratamiento}
                      titleTypographyProps={{ 
                        variant: 'h6', 
                        noWrap: true, 
                        sx: { 
                          fontWeight: 'bold',
                          color: '#212121'
                        } 
                      }}
                      action={
                        <Box>
                          <Tooltip title="Editar tratamiento" arrow>
                            <IconButton 
                              size="small" 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpen(treatment);
                              }}
                              aria-label={`Editar ${treatment.Tratamiento}`}
                              sx={{ 
                                color: '#757575',
                                '&:hover': { color: cardColor, transform: 'scale(1.1)' },
                                transition: 'all 0.2s'
                              }}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Eliminar tratamiento" arrow>
                            <IconButton 
                              size="small" 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenDelete(treatment);
                              }}
                              aria-label={`Eliminar ${treatment.Tratamiento}`}
                              sx={{ 
                                color: '#757575',
                                '&:hover': { color: '#f50057', transform: 'scale(1.1)' },
                                transition: 'all 0.2s'
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      }
                      sx={{ 
                        pb: 0,
                        pt: 2,
                        '& .MuiCardHeader-content': { overflow: 'hidden' }
                      }}
                    />
                    <CardContent sx={{ pt: 1, pb: 1, flexGrow: 1 }}>
                      {treatment.categoria && (
                        <Chip 
                          size="small" 
                          label={treatment.categoria.charAt(0).toUpperCase() + treatment.categoria.slice(1)}
                          sx={{ 
                            mb: 2,
                            background: `linear-gradient(45deg, ${cardColor} 30%, ${cardColor}BB 90%)`,
                            color: 'white',
                            fontWeight: 'bold',
                            borderRadius: '16px',
                            boxShadow: `0 2px 6px ${cardColor}60`,
                            '&:hover': {
                              transform: 'scale(1.05)',
                              boxShadow: `0 3px 8px ${cardColor}80`,
                            },
                            transition: 'all 0.2s',
                            border: '1px solid rgba(255,255,255,0.2)'
                          }}
                          icon={React.cloneElement(iconToUse as React.ReactElement, { 
                            sx: { color: 'white !important' } 
                          })}
                        />
                      )}
                      <Tooltip 
                        title={
                          <Box>
                            <Typography variant="body2" sx={{ mb: 1 }}>
                              {treatment.Descripción || 'Sin descripción'}
                            </Typography>
                            <Typography variant="body2" color="primary.light" sx={{ fontWeight: 'bold' }}>
                              Costo: {treatment.Costo !== undefined && treatment.Costo !== null
                                ? `$${Number(treatment.Costo).toFixed(2)}`
                                : "$0.00"}
                            </Typography>
                          </Box>
                        } 
                        placement="top" 
                        arrow
                        enterDelay={500}
                      >
                        <Typography variant="body2" color="text.secondary" sx={{ 
                          mb: 2, 
                          display: '-webkit-box', 
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          minHeight: '40px',
                          color: '#616161',
                          cursor: 'help'
                        }}>
                          {treatment.Descripción || 'Sin descripción'}
                        </Typography>
                      </Tooltip>
                      
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <AccessTimeIcon fontSize="small" sx={{ 
                            mr: 1, 
                            color: '#2979ff',
                            filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.2))'
                          }} />
                          <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#424242' }}>
                            Duración: {treatment.Duración || 'No especificada'}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <AttachMoneyIcon fontSize="small" sx={{ 
                            mr: 1, 
                            color: '#00c853',
                            filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.2))'
                          }} />
                          <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#424242' }}>
                            Costo: {treatment.Costo !== undefined && treatment.Costo !== null
                              ? `$${Number(treatment.Costo).toFixed(2)}`
                              : "$0.00"}
                          </Typography>
                        </Box>
                        {treatment.Tiempo_recuperación && (
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <RestoreIcon fontSize="small" sx={{ 
                              mr: 1, 
                              color: '#ff9100',
                              filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.2))'
                            }} />
                            <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#424242' }}>
                              Recuperación: {treatment.Tiempo_recuperación}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    </CardContent>
                    <Divider sx={{ opacity: 0.6 }} />
                    <CardActions sx={{ justifyContent: 'flex-end', p: 1.5 }}>
                      {treatment.Beneficios && (
                        <Chip 
                          icon={<FavoriteIcon />} 
                          size="small" 
                          label="Ver beneficios" 
                          variant="outlined"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenBenefits(treatment);
                          }}
                          sx={{ 
                            fontSize: '0.75rem', 
                            cursor: 'pointer',
                            borderColor: '#f50057',
                            color: '#f50057',
                            '&:hover': {
                              backgroundColor: '#f5005715',
                              borderColor: '#f50057',
                              boxShadow: '0 2px 5px rgba(245,0,87,0.3)',
                              transform: 'scale(1.05)'
                            },
                            transition: 'all 0.2s ease',
                            '& .MuiChip-icon': {
                              color: '#f50057'
                            }
                          }}
                        />
                      )}
                    </CardActions>
                  </Card>
                </Zoom>
              </Grid>
            );
          })
        ) : (
          // Estado sin resultados
          <Grid item xs={12}>
            <Fade in={true}>
              <Paper sx={{ 
                p: 5, 
                textAlign: 'center',
                borderRadius: 2,
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                background: '#f5f5f5'
              }}>
                {search ? (
                  <>
                    <Typography variant="body1" sx={{ color: '#757575', mb: 2 }}>
                      No se encontraron tratamientos para "{search}"
                    </Typography>
                    <Button 
                      variant="outlined" 
                      onClick={() => setSearch('')}
                      startIcon={<CloseIcon />}
                    >
                      Limpiar búsqueda
                    </Button>
                  </>
                ) : loading ? (
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <CircularProgress size={40} sx={{ mb: 2 }} />
                    <Typography variant="body1" sx={{ color: '#757575' }}>
                      Cargando tratamientos...
                    </Typography>
                  </Box>
                ) : (
                  <>
                    <Typography variant="body1" sx={{ color: '#757575', mb: 2 }}>
                      No hay tratamientos disponibles
                    </Typography>
                    <Button 
                      variant="contained" 
                      sx={{ 
                        mt: 2,
                        background: 'linear-gradient(45deg, #2979ff 30%, #00c853 90%)',
                        boxShadow: '0 3px 10px rgba(41, 121, 255, 0.5)',
                        color: 'white',
                        fontWeight: 'bold',
                        '&:hover': {
                          background: 'linear-gradient(45deg, #2979ff 20%, #00c853 80%)',
                          boxShadow: '0 5px 15px rgba(41, 121, 255, 0.7)',
                          transform: 'translateY(-2px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => handleOpen()}
                      startIcon={<AddIcon />}
                    >
                      Crear el primer tratamiento
                    </Button>
                  </>
                )}
              </Paper>
            </Fade>
          </Grid>
        )}
      </Grid>

      {/* Dialog para crear/editar tratamiento */}
      <Dialog 
        open={openDialog} 
        onClose={handleClose} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
          color: 'white',
          fontWeight: 'bold'
        }}>
          {selectedTreatment ? 'Editar Tratamiento' : 'Nuevo Tratamiento'}
        </DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  name="Tratamiento"
                  label="Nombre del Tratamiento"
                  value={formData.Tratamiento}
                  onChange={handleChange}
                  disabled={false}
                  autoFocus
                  variant="outlined"
                  error={!!error && !formData.Tratamiento}
                  helperText={!formData.Tratamiento && !!error ? "El nombre es obligatorio" : ""}
                  InputProps={{
                    sx: {
                      borderRadius: 1
                    }
                  }}
                />
                {error && error.includes(formData.Tratamiento || '') && (
                  <Typography color="error" variant="caption" sx={{ mt: 0.5, display: 'block' }}>
                    {error}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  select
                  fullWidth
                  name="categoria"
                  label="Categoría"
                  value={formData.categoria || 'consulta'}
                  onChange={handleChange}
                  variant="outlined"
                  InputProps={{
                    sx: {
                      borderRadius: 1
                    }
                  }}
                  SelectProps={{
                    MenuProps: {
                      PaperProps: {
                        style: {
                          maxHeight: 300
                        }
                      }
                    },
                    renderValue: (selected) => {
                      const categoryKey = selected as string;
                      const categoryColor = CATEGORIAS[categoryKey as keyof typeof CATEGORIAS]?.color || CATEGORIAS.default.color;
                      const categoryIcon = CATEGORIAS[categoryKey as keyof typeof CATEGORIAS]?.icon || CATEGORIAS.default.icon;
                      const label = CATEGORIAS_LISTA.find(cat => cat.value === categoryKey)?.label || 'Tratamiento';
                      
                      return (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{ 
                            color: categoryColor,
                            display: 'flex',
                            alignItems: 'center'
                          }}>
                            {React.cloneElement(categoryIcon as React.ReactElement, { fontSize: 'small' })}
                          </Box>
                          {label}
                        </Box>
                      );
                    }
                  }}
                >
                  {CATEGORIAS_LISTA.map((option) => (
                    <MenuItem 
                      key={option.value} 
                      value={option.value}
                      sx={{
                        '& .MuiListItemIcon-root': {
                          color: CATEGORIAS[option.value as keyof typeof CATEGORIAS]?.color
                        }
                      }}
                    >
                      <ListItemIcon>
                        {CATEGORIAS[option.value as keyof typeof CATEGORIAS]?.icon}
                      </ListItemIcon>
                      <ListItemText primary={option.label} />
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="Costo"
                  label="Costo"
                  type="number"
                  value={formData.Costo || ''}
                  onChange={handleChange}
                  variant="outlined"
                  InputProps={{
                    startAdornment: <AttachMoneyIcon fontSize="small" sx={{ mr: 0.5, color: 'success.main' }} />,
                    sx: {
                      borderRadius: 1
                    }
                  }}
                  // Mostrar un helper text para indicar formato de precio
                  helperText="Ingrese el costo sin símbolos ($)"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="Duración"
                  label="Duración"
                  value={formData.Duración}
                  onChange={handleChange}
                  placeholder="Ej: 30 minutos"
                  variant="outlined"
                  InputProps={{
                    startAdornment: <AccessTimeIcon fontSize="small" sx={{ mr: 0.5, color: 'primary.main' }} />,
                    sx: {
                      borderRadius: 1
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  name="Tiempo_recuperación"
                  label="Tiempo de Recuperación"
                  value={formData.Tiempo_recuperación}
                  onChange={handleChange}
                  placeholder="Ej: 1 semana"
                  variant="outlined"
                  InputProps={{
                    startAdornment: <RestoreIcon fontSize="small" sx={{ mr: 0.5, color: 'warning.main' }} />,
                    sx: {
                      borderRadius: 1
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="Descripción"
                  label="Descripción"
                  value={formData.Descripción}
                  onChange={handleChange}
                  multiline
                  rows={2}
                  variant="outlined"
                  InputProps={{
                    sx: {
                      borderRadius: 1
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="Beneficios"
                  label="Beneficios"
                  value={formData.Beneficios}
                  onChange={handleChange}
                  multiline
                  rows={2}
                  variant="outlined"
                  InputProps={{
                    startAdornment: <FavoriteIcon fontSize="small" sx={{ mr: 0.5, mt: 1, color: 'secondary.main' }} />,
                    sx: {
                      borderRadius: 1
                    }
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={handleClose} 
            disabled={loading}
            sx={{ 
              borderRadius: 2,
              textTransform: 'none'
            }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            disabled={loading || !formData.Tratamiento}
            sx={{ 
              borderRadius: 2,
              background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
              boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .3)',
              textTransform: 'none'
            }}
          >
            {loading ? <CircularProgress size={24} /> : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog para confirmar eliminación */}
      <Dialog 
        open={openDeleteDialog} 
        onClose={handleCloseDelete}
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
          }
        }}
      >
        <DialogTitle sx={{ 
          background: '#f44336',
          color: 'white',
          fontWeight: 'bold'
        }}>
          Confirmar Eliminación
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <Typography>
            ¿Está seguro de que desea eliminar el tratamiento "{selectedTreatment?.Tratamiento}"?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={handleCloseDelete} 
            disabled={loading}
            sx={{ 
              borderRadius: 2,
              textTransform: 'none'
            }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleDelete} 
            color="error" 
            variant="contained" 
            disabled={loading}
            sx={{ 
              borderRadius: 2,
              textTransform: 'none'
            }}
          >
            {loading ? <CircularProgress size={24} /> : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Diálogo de detalles completos del tratamiento */}
      <Dialog
        open={detailsDialog.open}
        onClose={handleCloseDetails}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            overflow: 'hidden'
          }
        }}
      >
        {detailsDialog.treatment && (
          <>
            <Box sx={{ 
              position: 'relative', 
              overflow: 'hidden',
              p: 3,
              bgcolor: detailsDialog.treatment.categoria
                ? `${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color}15` || '#f5f5f5'
                : '#f5f5f5',
            }}>
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '8px',
                  background: detailsDialog.treatment.categoria
                    ? `linear-gradient(45deg, ${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color} 30%, ${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color}AA 90%)` 
                    : 'linear-gradient(45deg, #757575 30%, #757575AA 90%)',
                }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar 
                    sx={{ 
                      width: 64, 
                      height: 64, 
                      bgcolor: detailsDialog.treatment.categoria
                        ? CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color
                        : '#757575',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '1.5rem',
                      boxShadow: detailsDialog.treatment.categoria
                        ? `0 4px 12px ${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color}70`
                        : '0 4px 12px rgba(0,0,0,0.2)',
                    }}
                  >
                    {getInitials(detailsDialog.treatment.Tratamiento)}
                  </Avatar>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#212121' }}>
                      {detailsDialog.treatment.Tratamiento}
                    </Typography>
                    {detailsDialog.treatment.categoria && (
                      <Chip 
                        size="small" 
                        label={detailsDialog.treatment.categoria.charAt(0).toUpperCase() + detailsDialog.treatment.categoria.slice(1)}
                        icon={React.cloneElement(
                          CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.icon || CATEGORIAS.default.icon as React.ReactElement, 
                          { sx: { color: 'white !important' } }
                        )}
                        sx={{ 
                          mt: 1,
                          background: detailsDialog.treatment.categoria
                            ? `linear-gradient(45deg, ${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color} 30%, ${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color}BB 90%)`
                            : 'linear-gradient(45deg, #757575 30%, #757575BB 90%)',
                          color: 'white',
                          fontWeight: 'bold',
                          borderRadius: '16px',
                          boxShadow: detailsDialog.treatment.categoria
                            ? `0 2px 6px ${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color}60`
                            : '0 2px 6px rgba(0,0,0,0.2)',
                        }}
                      />
                    )}
                  </Box>
                </Box>
                <IconButton
                  onClick={handleCloseDetails}
                  sx={{
                    color: '#757575',
                    '&:hover': { 
                      bgcolor: 'rgba(0,0,0,0.05)',
                      color: '#212121'
                    }
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            
            <DialogContent sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                    <InfoIcon sx={{ mr: 1 }} />
                    Descripción
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ 
                    bgcolor: 'rgba(0,0,0,0.02)', 
                    p: 2, 
                    borderRadius: 2,
                    border: '1px solid rgba(0,0,0,0.05)',
                    minHeight: '100px'
                  }}>
                    {detailsDialog.treatment.Descripción || 'No hay descripción disponible para este tratamiento.'}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                    <FavoriteIcon sx={{ mr: 1 }} />
                    Beneficios
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ 
                    bgcolor: 'rgba(0,0,0,0.02)', 
                    p: 2, 
                    borderRadius: 2,
                    border: '1px solid rgba(0,0,0,0.05)',
                    minHeight: '100px'
                  }}>
                    {detailsDialog.treatment.Beneficios || 'No hay beneficios registrados para este tratamiento.'}
                  </Typography>
                </Grid>
                
                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                </Grid>
                
                <Grid item xs={12} sm={4}>
                  <Paper 
                    elevation={0} 
                    sx={{ 
                      p: 2, 
                      bgcolor: '#e3f2fd', 
                      borderRadius: 2,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center'
                    }}
                  >
                    <AccessTimeIcon sx={{ fontSize: '2.5rem', color: '#2196f3', mb: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2196f3' }}>
                      Duración
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 1 }}>
                      {detailsDialog.treatment.Duración || 'No especificada'}
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={4}>
                  <Paper 
                    elevation={0} 
                    sx={{ 
                      p: 2, 
                      bgcolor: '#e8f5e9', 
                      borderRadius: 2,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center'
                    }}
                  >
                    <AttachMoneyIcon sx={{ fontSize: '2.5rem', color: '#4caf50', mb: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4caf50' }}>
                      Costo
                    </Typography>
                    <Typography variant="h5" sx={{ mt: 1, fontWeight: 'bold' }}>
                      {detailsDialog.treatment.Costo !== undefined && detailsDialog.treatment.Costo !== null
                        ? `$${Number(detailsDialog.treatment.Costo).toFixed(2)}`
                        : "$0.00"}
                    </Typography>
                  </Paper>
                </Grid>
                
                <Grid item xs={12} sm={4}>
                  <Paper 
                    elevation={0} 
                    sx={{ 
                      p: 2, 
                      bgcolor: '#fff3e0', 
                      borderRadius: 2,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center'
                    }}
                  >
                    <RestoreIcon sx={{ fontSize: '2.5rem', color: '#ff9800', mb: 1 }} />
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#ff9800' }}>
                      Tiempo de Recuperación
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 1 }}>
                      {detailsDialog.treatment.Tiempo_recuperación || 'No especificado'}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </DialogContent>
            
            <DialogActions sx={{ p: 3, pt: 0 }}>
              <Button onClick={handleCloseDetails} sx={{ textTransform: 'none' }}>
                Cerrar
              </Button>
              <Button 
                variant="contained" 
                onClick={() => {
                  handleCloseDetails();
                  handleOpen(detailsDialog.treatment);
                }} 
                sx={{ 
                  textTransform: 'none',
                  bgcolor: detailsDialog.treatment.categoria
                    ? CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color
                    : theme.palette.primary.main,
                  '&:hover': {
                    bgcolor: detailsDialog.treatment.categoria
                      ? `${CATEGORIAS[detailsDialog.treatment.categoria as keyof typeof CATEGORIAS]?.color}DD`
                      : theme.palette.primary.dark
                  }
                }}
                startIcon={<EditIcon />}
              >
                Editar tratamiento
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Diálogo de beneficios */}
      <Dialog
        open={benefitsDialog.open}
        onClose={handleCloseBenefits}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(45deg, #9c27b0 30%, #d500f9 90%)',
          color: 'white',
          fontWeight: 'bold',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FavoriteIcon sx={{ mr: 1 }} />
            Beneficios del Tratamiento
          </Box>
          <IconButton
            size="small"
            onClick={handleCloseBenefits}
            sx={{ color: 'white' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          {selectedTreatment && (
            <Box sx={{ mb: 3, p: 2, bgcolor: 'rgba(156, 39, 176, 0.08)', borderRadius: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                <AttachMoneyIcon sx={{ mr: 1, color: '#00c853' }} />
                Costo del tratamiento:
              </Typography>
              <Typography variant="h5" color="primary" sx={{ mt: 1, fontWeight: 'bold' }}>
                {selectedTreatment.Costo !== undefined && selectedTreatment.Costo !== null
                  ? `$${Number(selectedTreatment.Costo).toFixed(2)}`
                  : "$0.00"}
              </Typography>
            </Box>
          )}
          <Typography variant="h6" gutterBottom sx={{ color: '#9c27b0', fontWeight: 'medium' }}>
            Beneficios
          </Typography>
          <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
            {benefitsDialog.content}
          </Typography>
        </DialogContent>
      </Dialog>

      {/* Snackbar para errores */}
      <Snackbar 
        open={!!error} 
        autoHideDuration={6000} 
        onClose={() => setError(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setError(null)} 
          severity="error" 
          variant="filled"
          sx={{ width: '100%', borderRadius: 2, boxShadow: '0 3px 10px rgba(0,0,0,0.2)' }}
        >
          {error}
        </Alert>
      </Snackbar>

      {/* Snackbar para éxito */}
      <Snackbar 
        open={!!success} 
        autoHideDuration={4000} 
        onClose={() => setSuccess(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setSuccess(null)} 
          severity="success" 
          variant="filled"
          sx={{ width: '100%', borderRadius: 2, boxShadow: '0 3px 10px rgba(0,0,0,0.2)' }}
        >
          {success}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Treatments;