import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  LinearProgress,
  Avatar,
  useTheme,
  Stack,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Divider,
  alpha,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import {
  Person as PersonIcon,
  Event as EventIcon,
  MedicalServices as MedicalServicesIcon,
  TrendingUp as TrendingUpIcon,
  CalendarToday as CalendarTodayIcon,
  AccessTime as AccessTimeIcon,
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  NavigateNext as NavigateNextIcon
} from '@mui/icons-material';
import { pacientesService, citasService, tratamientosService } from '../../services/databaseService';
import { useAppointments } from '../../context/AppointmentContext';
import { format, parseISO, isToday, isBefore, isTomorrow, addDays } from 'date-fns';
import { es } from 'date-fns/locale';
import { Link } from 'react-router-dom';
import { supabase } from '../../config/supabase';
import { NotificationAlert } from '../common/Notification';
import { useNotification } from '../../context/NotificationContext';

export const Dashboard = () => {
  const theme = useTheme();
  const { appointments, loading: appointmentsLoading } = useAppointments();
  const [stats, setStats] = useState({
    totalCitas: 0,
    citasHoy: 0,
    totalTratamientos: 0,
  });
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<{ message: string; severity: 'success' | 'error' | 'info' | 'warning' } | null>(null);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<Array<{ message: string; date: string }>>([]);
  const [openHistory, setOpenHistory] = useState(false);
  const { showNotification } = useNotification();
  const [quickView, setQuickView] = useState<null | 'totalCitas' | 'citasHoy' | 'tratamientos'>(null);
  const [treatmentsQuick, setTreatmentsQuick] = useState([]);

  const closeNotification = () => {
    setOpen(false);
  };

  const handleNotificationClick = () => {
    setOpenHistory(true);
    closeNotification();
  };

  const handleDialogClose = () => {
    setOpenHistory(false);
  };

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        // Obteniendo estadísticas
        const [citas, tratamientos] = await Promise.all([
          citasService.getAll(),
          tratamientosService.getAll(),
        ]);

        setStats({
          totalCitas: citas?.length || 0,
          citasHoy: citas?.filter(cita => new Date(cita.dia_cita).toDateString() === new Date().toDateString()).length || 0,
          totalTratamientos: tratamientos?.length || 0,
        });
      } catch (error) {
        console.error('Error al cargar estadísticas:', error);
        showNotification('Error al cargar estadísticas', 'error');
      } finally {
        setLoading(false);
      }
    };

    loadStats();

    // Suscribirse a inserciones en la tabla de citas
    const channel = supabase.channel('realtime-citas')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'citas_clinicas' },
        (payload) => {
          const newNotification = {
            message: 'Se ha actualizado una cita',
            date: new Date().toLocaleString()
          };
          setHistory(prev => [newNotification, ...prev].slice(0, 10));
          setNotification({ message: newNotification.message, severity: 'info' });
          setOpen(true);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [showNotification]);

  useEffect(() => {
    if (quickView === 'tratamientos') {
      tratamientosService.getAll().then(setTreatmentsQuick).catch(() => setTreatmentsQuick([]));
    }
  }, [quickView]);

  // Filtrar las próximas citas (las 5 más cercanas)
  const upcomingAppointments = appointments
    .filter(app => {
      try {
        const appDate = parseISO(app.fecha);
        return !isBefore(appDate, new Date()) || isToday(appDate);
      } catch (e) {
        return false;
      }
    })
    .sort((a, b) => {
      try {
        return parseISO(a.fecha).getTime() - parseISO(b.fecha).getTime();
      } catch (e) {
        return 0;
      }
    })
    .slice(0, 5);

  // Formatear la fecha para mostrar
  const formatAppointmentDate = (dateStr) => {
    try {
      const date = parseISO(dateStr);
      if (isToday(date)) {
        return 'Hoy';
      } else if (isTomorrow(date)) {
        return 'Mañana';
      } else if (isBefore(date, addDays(new Date(), 7))) {
        return format(date, 'EEEE', { locale: es });
      } else {
        return format(date, 'dd/MM/yyyy', { locale: es });
      }
    } catch (e) {
      return dateStr;
    }
  };

  // Obtener color según estado
  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmada':
        return {
          bg: alpha(theme.palette.success.main, 0.1),
          color: theme.palette.success.main
        };
      case 'pendiente':
        return {
          bg: alpha(theme.palette.warning.main, 0.1),
          color: theme.palette.warning.main
        };
      case 'cancelada':
        return {
          bg: alpha(theme.palette.error.main, 0.1),
          color: theme.palette.error.main
        };
      case 'completada':
        return {
          bg: alpha(theme.palette.info.main, 0.1),
          color: theme.palette.info.main
        };
      default:
        return {
          bg: alpha(theme.palette.text.secondary, 0.1),
          color: theme.palette.text.secondary
        };
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {notification && (
      <NotificationAlert
        open={open}
          message={notification.message}
          severity={notification.severity}
        onClose={closeNotification}
        onClick={handleNotificationClick}
      />
      )}
      <Dialog open={openHistory} onClose={handleDialogClose} maxWidth="xs" fullWidth>
        <DialogTitle>Notificaciones recientes</DialogTitle>
        <DialogContent>
          <List>
            {history.length === 0 ? (
              <ListItem>
                <ListItemText primary="No hay notificaciones recientes." />
              </ListItem>
            ) : (
              history.map((notif, idx) => (
                <ListItem key={idx} divider>
                  <ListItemText
                    primary={notif.message}
                    secondary={notif.date}
                  />
                </ListItem>
              ))
            )}
          </List>
        </DialogContent>
      </Dialog>
      {/* Tarjetas de estadísticas */}
      <Grid container spacing={3}>
        {/* Citas */}
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
            borderRadius: 2, 
            boxShadow: theme.shadows[2],
            transition: 'transform 0.3s',
              cursor: 'pointer',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: theme.shadows[6],
              },
            }}
            onClick={() => setQuickView('totalCitas')}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography color="text.secondary" variant="subtitle2">
                  Total Citas
                </Typography>
                <Avatar sx={{ bgcolor: '#4caf50', width: 40, height: 40 }}>
                  <EventIcon />
                </Avatar>
              </Box>
              {loading ? (
                <LinearProgress sx={{ my: 2 }} />
              ) : (
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                  {stats.totalCitas}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Citas de hoy */}
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
            borderRadius: 2, 
            boxShadow: theme.shadows[2],
            transition: 'transform 0.3s',
              cursor: 'pointer',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: theme.shadows[6],
              },
            }}
            onClick={() => setQuickView('citasHoy')}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography color="text.secondary" variant="subtitle2">
                  Citas del Día
                </Typography>
                <Avatar sx={{ bgcolor: '#ff9800', width: 40, height: 40 }}>
                  <CalendarTodayIcon />
                </Avatar>
              </Box>
              {loading ? (
                <LinearProgress sx={{ my: 2 }} />
              ) : (
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                  {stats.citasHoy}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Tratamientos */}
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
            borderRadius: 2, 
            boxShadow: theme.shadows[2],
            transition: 'transform 0.3s',
              cursor: 'pointer',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: theme.shadows[6],
              },
            }}
            onClick={() => setQuickView('tratamientos')}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography color="text.secondary" variant="subtitle2">
                  Tratamientos
                </Typography>
                <Avatar sx={{ bgcolor: '#f44336', width: 40, height: 40 }}>
                  <MedicalServicesIcon />
                </Avatar>
              </Box>
              {loading ? (
                <LinearProgress sx={{ my: 2 }} />
              ) : (
                <Typography variant="h4" component="div" sx={{ fontWeight: 'bold' }}>
                  {stats.totalTratamientos}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Modal de vista rápida */}
      <Dialog open={!!quickView} onClose={() => setQuickView(null)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {quickView === 'totalCitas' && 'Próximas 5 Citas'}
          {quickView === 'citasHoy' && 'Citas del Día'}
          {quickView === 'tratamientos' && 'Tratamientos Activos'}
        </DialogTitle>
        <DialogContent>
          {quickView === 'totalCitas' && (
            <List>
              {upcomingAppointments.length === 0 ? (
                <ListItem>
                  <ListItemText primary="No hay próximas citas." />
                </ListItem>
              ) : (
                upcomingAppointments.map((cita, idx) => (
                  <ListItem key={idx} divider>
                    <ListItemText
                      primary={`${cita.paciente_nombre || 'Paciente'} - ${formatAppointmentDate(cita.fecha)} ${cita.hora || ''}`}
                      secondary={cita.tratamiento || ''}
                    />
                  </ListItem>
                ))
              )}
            </List>
          )}
          {quickView === 'citasHoy' && (
            <List>
              {appointments.filter(app => isToday(parseISO(app.fecha))).length === 0 ? (
                <ListItem>
                  <ListItemText primary="No hay citas para hoy." />
                </ListItem>
              ) : (
                appointments.filter(app => isToday(parseISO(app.fecha))).map((cita, idx) => (
                  <ListItem key={idx} divider>
                    <ListItemText
                      primary={`${cita.paciente_nombre || 'Paciente'} - ${cita.hora || ''}`}
                      secondary={`${cita.tratamiento || ''} | Estado: ${cita.estado || 'pendiente'}`}
                    />
                  </ListItem>
                ))
              )}
            </List>
          )}
          {quickView === 'tratamientos' && (
            <List>
              {treatmentsQuick.length > 0 ? (
                treatmentsQuick.map((trat, idx) => (
                  <ListItem key={idx} divider>
                    <ListItemText
                      primary={trat.Tratamiento || trat.nombre || 'Tratamiento'}
                      secondary={trat.cantidad_pacientes ? `Pacientes: ${trat.cantidad_pacientes}` : ''}
                    />
                  </ListItem>
                ))
              ) : (
                <ListItem>
                  <ListItemText primary="No hay tratamientos registrados." />
                </ListItem>
              )}
            </List>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}; 