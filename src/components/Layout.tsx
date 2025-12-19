import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Snackbar,
  Alert,
  Avatar,
  Menu,
  MenuItem,
  Divider
} from '@mui/material';
import {
  Home,
  Today,
  Folder,
  Settings,
  Brightness4,
  Brightness7,
  Logout,
  Person
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';
import { useSync } from '../contexts/SyncContext';
import { useAuth } from '../contexts/AuthContext';
import { useInstallPrompt } from '../hooks/useInstallPrompt';
import InstallPrompt from './InstallPrompt';
import SyncStatus from './SyncStatus';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, toggleTheme } = useTheme();
  const { isOnline, pendingCount } = useSync();
  const { user, signOut } = useAuth();
  const { showInstallPrompt, installApp, dismissInstallPrompt } = useInstallPrompt();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleSignOut = async () => {
    await signOut();
    handleMenuClose();
    navigate('/');
  };

  const getCurrentTab = () => {
    const path = location.pathname;
    if (path.startsWith('/tasks/today')) return 1;
    if (path.startsWith('/projects')) return 2;
    if (path.startsWith('/settings')) return 3;
    return 0;
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    switch (newValue) {
      case 0:
        navigate('/tasks');
        break;
      case 1:
        navigate('/tasks/today');
        break;
      case 2:
        navigate('/projects');
        break;
      case 3:
        navigate('/settings');
        break;
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar 
        position="sticky"
        sx={{
          background: mode === 'dark' 
            ? '#151B2E' 
            : '#FFFFFF',
          boxShadow: mode === 'dark'
            ? '0 2px 8px rgba(0,0,0,0.3)'
            : '0 2px 8px rgba(0,0,0,0.08)',
          borderBottom: mode === 'dark'
            ? '1px solid rgba(255,255,255,0.08)'
            : '1px solid rgba(0,0,0,0.08)'
        }}
      >
        <Toolbar>
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: mode === 'dark' ? '#E8EAED' : '#1A1A1A'
            }}
          >
            TaskFlow Pro
          </Typography>
          <SyncStatus />
          <IconButton
            onClick={toggleTheme}
            aria-label="toggle theme"
            sx={{ 
              minWidth: '44px', 
              minHeight: '44px',
              mr: 1,
              color: mode === 'dark' ? '#E8EAED' : '#1A1A1A',
              '&:hover': {
                background: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.04)'
              }
            }}
          >
            {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
          <IconButton
            onClick={handleMenuClick}
            sx={{ 
              minWidth: '44px', 
              minHeight: '44px', 
              p: 0,
              '&:hover': {
                opacity: 0.9
              }
            }}
          >
            <Avatar 
              sx={{ 
                width: 36, 
                height: 36,
                bgcolor: mode === 'dark' 
                  ? 'rgba(74, 158, 255, 0.2)' 
                  : 'rgba(25, 118, 210, 0.1)',
                color: mode === 'dark' ? '#4A9EFF' : '#1976d2',
                fontSize: '0.875rem',
                fontWeight: 700,
                border: mode === 'dark' 
                  ? '2px solid rgba(74, 158, 255, 0.3)' 
                  : '2px solid rgba(25, 118, 210, 0.2)'
              }}
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 240,
                borderRadius: '12px',
                boxShadow: mode === 'dark' 
                  ? '0 8px 24px rgba(0,0,0,0.4)' 
                  : '0 8px 24px rgba(0,0,0,0.15)',
                border: mode === 'dark' 
                  ? '1px solid rgba(255,255,255,0.08)' 
                  : '1px solid rgba(0,0,0,0.08)'
              }
            }}
          >
            <Box sx={{ px: 2, py: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                <Avatar 
                  sx={{ 
                    width: 40, 
                    height: 40,
                    bgcolor: mode === 'dark' ? 'rgba(74, 158, 255, 0.2)' : 'rgba(25, 118, 210, 0.1)',
                    color: mode === 'dark' ? '#4A9EFF' : '#1976d2',
                    fontSize: '1rem',
                    fontWeight: 700,
                    border: mode === 'dark' 
                      ? '2px solid rgba(74, 158, 255, 0.3)' 
                      : '2px solid rgba(25, 118, 210, 0.2)'
                  }}
                >
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography 
                    variant="subtitle2" 
                    sx={{ 
                      fontWeight: 600,
                      color: mode === 'dark' ? '#E8EAED' : '#1A1A1A',
                      lineHeight: 1.2,
                      mb: 0.5
                    }}
                    noWrap
                  >
                    {user?.name || 'User'}
                  </Typography>
                  {user?.username && (
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: mode === 'dark' ? '#9AA0A6' : '#5F6368',
                        display: 'block',
                        mb: 0.5
                      }}
                      noWrap
                    >
                      {user.username}
                    </Typography>
                  )}
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: mode === 'dark' ? '#9AA0A6' : '#5F6368',
                      display: 'block'
                    }}
                    noWrap
                  >
                    {user?.email || ''}
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Divider />
            <MenuItem 
              onClick={() => { navigate('/settings'); handleMenuClose(); }}
              sx={{
                py: 1.5,
                '&:hover': {
                  background: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'
                }
              }}
            >
              <Person sx={{ mr: 2, fontSize: 20 }} />
              <Typography sx={{ color: mode === 'dark' ? '#E8EAED' : '#1A1A1A' }}>
                Profile & Settings
              </Typography>
            </MenuItem>
            <MenuItem 
              onClick={handleSignOut}
              sx={{
                py: 1.5,
                '&:hover': {
                  background: mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'
                }
              }}
            >
              <Logout sx={{ mr: 2, fontSize: 20 }} />
              <Typography sx={{ color: mode === 'dark' ? '#E8EAED' : '#1A1A1A' }}>
                Sign Out
              </Typography>
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, pb: 7 }}>
        {children}
      </Box>

      <BottomNavigation
        value={getCurrentTab()}
        onChange={handleTabChange}
        showLabels
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          borderTop: 1,
          borderColor: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
          backdropFilter: 'blur(10px)',
          background: mode === 'dark' 
            ? 'rgba(18, 18, 18, 0.9)'
            : 'rgba(255, 255, 255, 0.9)',
          zIndex: 1000,
          '& .MuiBottomNavigationAction-root': {
            color: mode === 'dark' ? '#9AA0A6' : '#5F6368',
            '&.Mui-selected': {
              color: mode === 'dark' ? '#4A9EFF' : '#1976d2'
            }
          }
        }}
      >
        <BottomNavigationAction label="All Tasks" icon={<Home />} />
        <BottomNavigationAction label="Today" icon={<Today />} />
        <BottomNavigationAction label="Projects" icon={<Folder />} />
        <BottomNavigationAction label="Settings" icon={<Settings />} />
      </BottomNavigation>

      {!isOnline && (
        <Snackbar open={!isOnline} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
          <Alert severity="warning">You're offline. Changes will sync when connection is restored.</Alert>
        </Snackbar>
      )}

      {pendingCount > 0 && isOnline && (
        <Snackbar 
          open={pendingCount > 0} 
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          autoHideDuration={3000}
          onClose={() => {}}
        >
          <Alert severity="info" sx={{ borderRadius: '12px' }}>
            {pendingCount} item(s) pending sync
          </Alert>
        </Snackbar>
      )}

      <InstallPrompt
        open={showInstallPrompt}
        onInstall={installApp}
        onDismiss={dismissInstallPrompt}
      />
    </Box>
  );
}

