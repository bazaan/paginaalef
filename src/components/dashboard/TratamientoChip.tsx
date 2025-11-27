import React, { useState } from 'react';
import {
  Box,
  Typography,
  Dialog,
  Avatar,
  Divider,
  Button,
  Chip,
  useTheme,
  alpha
} from '@mui/material';
import { LocalHospital as LocalHospitalIcon } from '@mui/icons-material';

interface TratamientoChipProps {
  tratamiento: string;
  getCategoryFromTreatment: (tratamiento: string) => string;
  getTreatmentColor: (tratamiento: string, categoria?: string) => { 
    backgroundColor: string; 
    borderColor: string; 
    textColor: string; 
  };
}

const TratamientoChip: React.FC<TratamientoChipProps> = ({ 
  tratamiento, 
  getCategoryFromTreatment,
  getTreatmentColor 
}) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  // Determinar color basado en el tipo de tratamiento
  const { backgroundColor, borderColor } = getTreatmentColor(tratamiento);
  const chipColor = borderColor;
  const chipBgColor = alpha(backgroundColor, 0.1);
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDialogOpen(true);
  };
  
  return (
    <>
      <Box 
        sx={{ 
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center'
        }}
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        onClick={handleClick}
      >
        <Chip 
          icon={<LocalHospitalIcon />}
          label={tratamiento.length > 15 ? `${tratamiento.substring(0, 15)}...` : tratamiento}
          size="small"
          sx={{
            backgroundColor: chipBgColor,
            color: chipColor,
            fontWeight: 600,
            border: `1px solid ${alpha(chipColor, 0.3)}`,
            '& .MuiChip-icon': {
              color: chipColor
            },
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: alpha(chipColor, 0.15),
              transform: 'translateY(-2px)',
              boxShadow: `0 4px 12px ${alpha(chipColor, 0.2)}`
            },
            cursor: 'pointer'
          }}
        />
        
        {/* Tooltip que aparece al pasar el mouse */}
        {expanded && !dialogOpen && (
          <Box
            sx={{
              position: 'absolute',
              top: -45,
              left: 0,
              backgroundColor: theme.palette.background.paper,
              color: chipColor,
              fontWeight: 600,
              border: `1px solid ${chipColor}`,
              boxShadow: `0 4px 20px ${alpha(chipColor, 0.25)}`,
              padding: '8px 12px',
              borderRadius: '8px',
              zIndex: 1500,
              maxWidth: '300px',
              animation: 'fadeIn 0.2s ease',
              '@keyframes fadeIn': {
                '0%': {
                  opacity: 0,
                  transform: 'translateY(10px)'
                },
                '100%': {
                  opacity: 1,
                  transform: 'translateY(0)'
                }
              }
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {tratamiento}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {getCategoryFromTreatment(tratamiento)}
            </Typography>
          </Box>
        )}
      </Box>
      
      {/* Dialog que aparece al hacer clic */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: `0 10px 40px ${alpha(chipColor, 0.25)}`,
            maxWidth: '350px',
            width: '100%'
          }
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Box sx={{ p: 3 }}>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 2, 
              mb: 2
            }}
          >
            <Avatar
              sx={{
                bgcolor: backgroundColor,
                color: '#fff',
                width: 50,
                height: 50,
                boxShadow: `0 4px 14px ${alpha(backgroundColor, 0.4)}`
              }}
            >
              <LocalHospitalIcon />
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={700} color={chipColor}>
                Detalle del Tratamiento
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {getCategoryFromTreatment(tratamiento)}
              </Typography>
            </Box>
          </Box>
          
          <Divider sx={{ mb: 2 }} />
          
          <Typography variant="body1" paragraph>
            {tratamiento}
          </Typography>
          
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <Button 
              variant="contained" 
              onClick={(e) => {
                e.stopPropagation();
                setDialogOpen(false);
              }}
              sx={{
                bgcolor: backgroundColor,
                '&:hover': {
                  bgcolor: alpha(backgroundColor, 0.8)
                }
              }}
            >
              Cerrar
            </Button>
          </Box>
        </Box>
      </Dialog>
    </>
  );
};

export default TratamientoChip; 