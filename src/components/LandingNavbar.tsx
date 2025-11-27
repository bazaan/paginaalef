import React from 'react';
import { AppBar, Toolbar, Box, Typography, Button, Container } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';

const LandingNavbar: React.FC = () => (
  <AppBar position="static" elevation={0} sx={{ 
    bgcolor: '#fff', 
    color: '#000', 
    borderBottom: '1px solid #eee'
  }}>
    <Container maxWidth="lg">
      <Toolbar sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        py: 2,
        px: { xs: 2, md: 0 }
      }}>
        <Typography variant="h5" sx={{ 
          fontWeight: 700, 
          letterSpacing: 2,
          fontSize: '1.5rem'
        }}>
          POTENZIA
        </Typography>

        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 3,
          mx: 'auto',
          px: 4
        }}>
          <Button sx={{ 
            color: '#000', 
            fontSize: '0.85rem',
            letterSpacing: 1,
            minWidth: 'auto',
            '&:hover': { color: '#1976d2' }
          }}>
            HOME
          </Button>
          <Button sx={{ 
            color: '#000', 
            fontSize: '0.85rem',
            letterSpacing: 1,
            minWidth: 'auto',
            '&:hover': { color: '#1976d2' }
          }}>
            FEATURES
          </Button>
          <Button sx={{ 
            color: '#000', 
            fontSize: '0.85rem',
            letterSpacing: 1,
            minWidth: 'auto',
            '&:hover': { color: '#1976d2' }
          }}>
            PORTFOLIO
          </Button>
          <Button sx={{ 
            color: '#000', 
            fontSize: '0.85rem',
            letterSpacing: 1,
            minWidth: 'auto',
            '&:hover': { color: '#1976d2' }
          }}>
            BLOG
          </Button>
          <Button sx={{ 
            color: '#000', 
            fontSize: '0.85rem',
            letterSpacing: 1,
            minWidth: 'auto',
            '&:hover': { color: '#1976d2' }
          }}>
            ELEMENTS
          </Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <SearchOutlinedIcon sx={{ 
            fontSize: 20, 
            cursor: 'pointer',
            '&:hover': { color: '#1976d2' }
          }} />
          <ShoppingCartOutlinedIcon sx={{ 
            fontSize: 20, 
            cursor: 'pointer',
            '&:hover': { color: '#1976d2' }
          }} />
          <MenuOutlinedIcon sx={{ 
            fontSize: 20, 
            cursor: 'pointer',
            '&:hover': { color: '#1976d2' }
          }} />
        </Box>
      </Toolbar>
    </Container>
  </AppBar>
);

export default LandingNavbar; 