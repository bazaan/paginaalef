import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  CircularProgress,
  Grid,
  useTheme,
  useMediaQuery,
  Divider,
  Link,
  Alert
} from '@mui/material';

import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LoginIcon from '@mui/icons-material/Login';

const Login = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const { showNotification } = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    
    try {
      const result = await signIn(email, password);
      
      if (result.success) {
        showNotification('Inicio de sesión exitoso', 'success');
        navigate('/dashboard');
      } else {
        setError(result.error || 'Error al iniciar sesión');
        showNotification(result.error || 'Error al iniciar sesión', 'error');
      }
    } catch (err) {
      setError('Error al iniciar sesión');
      showNotification('Error al iniciar sesión', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        bgcolor: '#f5f9fc',
        position: 'relative',
      }}
    >
      {/* Fondo dividido */}
      <Box 
        sx={{ 
          width: '100%', 
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          background: 'linear-gradient(to right, #f5f9fc 50%, #0066cc 50%)',
          opacity: 0.05,
          zIndex: 0
        }} 
      />
      
      <Container 
        maxWidth={false} 
        sx={{ 
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1,
          p: 2
        }}
      >
        <Paper
          elevation={3}
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            maxWidth: '1100px',
            width: '100%',
            overflow: 'hidden',
            borderRadius: '12px',
            position: 'relative',
          }}
        >
          {/* Lado izquierdo - Información de la plataforma */}
          {!isMobile && (
            <Box
              sx={{
                width: '50%',
                background: 'linear-gradient(135deg, #004999 0%, #0066cc 100%)',
                p: 5,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                color: 'white',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundImage: 'url(/images/imagenprinicpaljaj.jpg)',
                  opacity: 0.15,
                }
              }}
            >
              <Box sx={{ position: 'relative', zIndex: 2 }}>
                <Typography 
                  variant="h3" 
                  component="h1" 
                  fontWeight="bold"
                  sx={{ mb: 2 }}
                >
                  Plataforma Médica Inteligente
                </Typography>
                
                <Typography 
                  variant="h6"
                  sx={{ mb: 4, fontWeight: 'normal', opacity: 0.9 }}
                >
                  La solución completa para gestionar tu clínica con inteligencia artificial
                </Typography>
                
                <Box 
                  sx={{ 
                    py: 3, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: 2 
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box 
                      sx={{ 
                        width: 40, 
                        height: 40, 
                        borderRadius: '50%', 
                        bgcolor: 'rgba(255,255,255,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Typography variant="h6">1</Typography>
                    </Box>
                    <Typography variant="body1">Gestión segura de pacientes</Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box 
                      sx={{ 
                        width: 40, 
                        height: 40, 
                        borderRadius: '50%', 
                        bgcolor: 'rgba(255,255,255,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Typography variant="h6">2</Typography>
                    </Box>
                    <Typography variant="body1">Expedientes clínicos digitales</Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box 
                      sx={{ 
                        width: 40, 
                        height: 40, 
                        borderRadius: '50%', 
                        bgcolor: 'rgba(255,255,255,0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Typography variant="h6">3</Typography>
                    </Box>
                    <Typography variant="body1">Calendario y gestión de citas</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          )}
          
          {/* Lado derecho - Formulario de login */}
          <Box
            sx={{
              width: { xs: '100%', md: '50%' },
              p: { xs: 3, sm: 4, md: 5 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              mb: 5,
              mt: 2,
              position: 'relative',
              p: 3
            }}>
              <Box 
                component="img" 
                src="/images/2.png" 
                alt="Alef Company" 
                sx={{ 
                  height: { xs: 120, sm: 180, md: 220 },
                  maxWidth: '100%',
                  filter: 'drop-shadow(0 4px 8px rgba(0,102,204,0.2))',
                  position: 'relative',
                  zIndex: 1,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    filter: 'drop-shadow(0 6px 12px rgba(0,102,204,0.3))'
                  }
                }} 
              />
            </Box>
            
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography 
                variant="h4" 
                component="h2" 
                fontWeight="bold" 
                color="#2c3e50"
                sx={{ mb: 1 }}
              >
                Bienvenido de nuevo
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Accede a tu cuenta para gestionar tu clínica
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, ml: 1 }}>
                Correo Electrónico *
              </Typography>
              <TextField
                fullWidth
                id="email"
                name="email"
                placeholder="Ingresa tu correo"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1, ml: 1 }}>
                Contraseña *
              </Typography>
              <TextField
                fullWidth
                name="password"
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={toggleShowPassword}
                        edge="end"
                        aria-label="toggle password visibility"
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', my: 1 }}>
                <Link href="#" underline="hover" color="primary" sx={{ fontSize: '0.875rem' }}>
                  ¿Olvidaste tu contraseña?
                </Link>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mt: 2, width: '100%' }}>
                  {error}
                </Alert>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isLoading}
                sx={{ 
                  mt: 3, 
                  py: 1.5,
                  bgcolor: '#0066CC',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  '&:hover': {
                    bgcolor: '#004999',
                  },
                  position: 'relative'
                }}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  <>
                    <LoginIcon sx={{ mr: 1 }} />
                    Iniciar Sesión
                  </>
                )}
              </Button>
            </Box>
            
            <Box sx={{ mt: 5, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Si necesitas acceso al sistema, contacta con el administrador para crear tu cuenta.
              </Typography>
            </Box>

            <Box sx={{ position: 'absolute', bottom: 20, left: 0, width: '100%', textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Todos tus datos están protegidos con los más altos estándares de seguridad.
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login; 