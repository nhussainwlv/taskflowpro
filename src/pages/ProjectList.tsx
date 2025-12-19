import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Fab,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  useTheme
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { getProjects, Project } from '../db/database';

export default function ProjectList() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const userId = 'current-user';
      const allProjects = await getProjects(userId);
      setProjects(allProjects);
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <Typography 
        variant="h5" 
        gutterBottom
        sx={{ 
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: 'text.primary',
          mb: 3
        }}
      >
        Projects 
        <Box component="span" sx={{ ml: 1, color: 'text.secondary', fontWeight: 500 }}>
          ({projects.length})
        </Box>
      </Typography>

      {projects.length === 0 ? (
        <Box 
          sx={{ 
            textAlign: 'center', 
            py: 8,
            background: theme.palette.mode === 'dark' 
              ? 'rgba(255,255,255,0.03)' 
              : 'rgba(0,0,0,0.02)',
            borderRadius: '16px',
            border: `2px dashed ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`
          }}
        >
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600, color: theme.palette.text.primary }}>
            No projects yet
          </Typography>
          <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
            Create your first project to get started!
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {projects.map((project) => (
            <Grid item xs={12} sm={6} key={project.id}>
              <Card
                sx={{ 
                  cursor: 'pointer', 
                  minHeight: '120px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: theme.palette.mode === 'dark'
                      ? '0 8px 24px rgba(0,0,0,0.4)'
                      : '0 8px 24px rgba(0,0,0,0.12)'
                  }
                }}
                onClick={() => navigate(`/projects/${project.id}`)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Chip
                      label={project.name}
                      sx={{ backgroundColor: project.color }}
                    />
                  </Box>
                  {project.description && (
                    <Typography variant="body2" color="text.secondary">
                      {project.description}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Fab
        color="primary"
        aria-label="add project"
        sx={{
          position: 'fixed',
          bottom: 80,
          right: 16,
          minWidth: '56px',
          minHeight: '56px'
        }}
        onClick={() => navigate('/projects/new')}
      >
        <Add />
      </Fab>
    </Container>
  );
}

