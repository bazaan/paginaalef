import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  useTheme,
  useMediaQuery,
  Avatar,
  Divider,
  Container,
  Paper,
  Tooltip,
  Badge,
  Stack,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Person as PersonIcon,
  Event as EventIcon,
  MedicalServices as MedicalServicesIcon,
  ExitToApp as ExitToAppIcon,
  ChevronLeft as ChevronLeftIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { useNotification } from "../../context/NotificationContext";

const drawerWidth = 280;

export const Layout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { showNotification } = useNotification();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const isCurrentPath = (path: string) => {
    return location.pathname === path;
  };

  const handleBellClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Pacientes', icon: <PersonIcon />, path: '/dashboard/patients' },
    { text: 'Citas', icon: <EventIcon />, path: '/dashboard/appointments' },
    { text: 'Tratamientos', icon: <MedicalServicesIcon />, path: '/dashboard/treatments' },
  ];

  const drawer = (
    <Box sx={{ height: '100%', bgcolor: 'background.default' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 4, mb: 2 }}>
        <Box
          component="img"
          src="/images/2.png"
          alt="Alef Company Logo"
          sx={{ height: 110, width: 110, mb: 1, borderRadius: '50%', boxShadow: '0 4px 16px rgba(56,132,228,0.10)' }}
        />
      </Box>

      <Divider />

      <List sx={{ p: 2 }}>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            onClick={() => {
              navigate(item.path);
              if (isMobile) handleDrawerToggle();
            }}
            sx={{
              mb: 1,
              borderRadius: 2,
              bgcolor: isCurrentPath(item.path) 
                ? 'primary.main' 
                : 'transparent',
              color: isCurrentPath(item.path) 
                ? 'primary.contrastText' 
                : 'text.primary',
              '&:hover': {
                bgcolor: isCurrentPath(item.path) 
                  ? 'primary.dark'
                  : 'action.hover',
                transform: 'translateX(4px)',
                transition: 'all 0.3s',
              },
            }}
          >
            <ListItemIcon 
              sx={{
                color: isCurrentPath(item.path) 
                  ? 'primary.contrastText' 
                  : 'primary.main',
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText 
              primary={item.text}
              primaryTypographyProps={{
                fontWeight: isCurrentPath(item.path) ? 600 : 400,
              }}
            />
          </ListItem>
        ))}
      </List>

      <Divider />

      <List sx={{ p: 2, mt: 'auto' }}>
        <ListItem
          button
          onClick={() => {
            // Implementar lógica de cierre de sesión aquí
            navigate('/');
          }}
          sx={{
            borderRadius: 2,
            color: 'error.main',
            '&:hover': {
              bgcolor: 'error.main',
              color: 'error.contrastText',
              transform: 'translateX(4px)',
              transition: 'all 0.3s',
            },
          }}
        >
          <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
            <ExitToAppIcon />
          </ListItemIcon>
          <ListItemText primary="Cerrar Sesión" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          bgcolor: 'background.paper',
          backdropFilter: 'blur(6px)',
          color: 'text.primary',
          boxShadow: 'none',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box component="img" src="/images/2.png" alt="Alef Logo" sx={{ height: 72, width: 72, mr: 1 }} />
          </Box>

          <Stack direction="row" spacing={1}>
            <Tooltip title="Notificaciones">
              <IconButton color="inherit" onClick={() => showNotification('No hay notificaciones nuevas', 'info')}>
                <Badge color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>
            <Tooltip title="Configuración">
              <IconButton color="inherit">
                <SettingsIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Perfil">
              <IconButton>
                <Avatar 
                  sx={{ 
                    width: 32, 
                    height: 32,
                    bgcolor: 'primary.main',
                  }}
                >
                  <PersonIcon sx={{ fontSize: 20 }} />
                </Avatar>
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        {/* Drawer móvil */}
        <Drawer
          variant="temporary"
          anchor="left"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              bgcolor: 'background.default',
              backgroundImage: 'none',
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Drawer permanente */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              bgcolor: 'background.default',
              borderRight: '1px solid',
              borderColor: 'divider',
              backgroundImage: 'none',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          bgcolor: '#f8fafc',
        }}
      >
        <Toolbar />
        <Container maxWidth="xl">
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              bgcolor: 'background.paper',
              minHeight: 'calc(100vh - 140px)',
              boxShadow: '0 0 2px 0 rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.08)',
            }}
          >
            <Outlet />
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}; 