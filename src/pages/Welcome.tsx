import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  alpha,
  useTheme
} from '@mui/material';
import {
  TaskAlt,
  Speed,
  Security,
  Sync,
  TrendingUp,
  Group
} from '@mui/icons-material';

// Simple motion components without framer-motion for now
const MotionBox = ({ children, ...props }: any) => <Box {...props}>{children}</Box>;
const MotionCard = ({ children, ...props }: any) => <Card {...props}>{children}</Card>;

const features = [
  {
    icon: <TaskAlt sx={{ fontSize: 40 }} />,
    title: 'Smart Task Management',
    description: 'Organize, prioritize, and track all your tasks in one place'
  },
  {
    icon: <Speed sx={{ fontSize: 40 }} />,
    title: 'Lightning Fast',
    description: 'Optimized for performance with instant sync and offline support'
  },
  {
    icon: <Security sx={{ fontSize: 40 }} />,
    title: 'Secure & Private',
    description: 'Your data is encrypted and stored securely on your device'
  },
  {
    icon: <Sync sx={{ fontSize: 40 }} />,
    title: 'Works Offline',
    description: 'Continue working even without internet connection'
  },
  {
    icon: <TrendingUp sx={{ fontSize: 40 }} />,
    title: 'Track Progress',
    description: 'Visualize your productivity with insights and analytics'
  },
  {
    icon: <Group sx={{ fontSize: 40 }} />,
    title: 'Team Collaboration',
    description: 'Share projects and collaborate with your team seamlessly'
  }
];

export default function Welcome() {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          pointerEvents: 'none'
        }
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: 8 }}>
        {/* Hero Section */}
        <MotionBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{ textAlign: 'center', mb: 8 }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 800,
              color: '#FFFFFF',
              mb: 2,
              textShadow: '0 4px 20px rgba(0,0,0,0.3)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1
            }}
          >
            Work Smarter with
            <Box component="span" sx={{ display: 'block', color: '#FFFFFF' }}>
              TaskFlow Pro
            </Box>
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: '#FFFFFF',
              mb: 4,
              maxWidth: '600px',
              mx: 'auto',
              fontWeight: 400,
              lineHeight: 1.6,
              opacity: 0.95
            }}
          >
            Plan, manage and track all your tasks in one flexible platform.
            Built for teams who want to get things done.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/signup')}
              sx={{
                minHeight: '56px',
                minWidth: '200px',
                fontSize: '1rem',
                fontWeight: 600,
                borderRadius: '12px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                textTransform: 'none',
                background: '#FFFFFF',
                color: '#1A1A1A',
                '&:hover': {
                  background: '#F5F5F5',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.25)'
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              Get Started Free
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/signin')}
              sx={{
                minHeight: '56px',
                minWidth: '200px',
                fontSize: '1.1rem',
                fontWeight: 600,
                borderRadius: '12px',
                borderColor: 'white',
                color: 'white',
                textTransform: 'none',
                '&:hover': {
                  borderColor: 'white',
                  background: 'rgba(255,255,255,0.1)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Sign In
            </Button>
          </Box>
        </MotionBox>

        {/* Features Grid */}
        <Grid container spacing={4} sx={{ mt: 8 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <MotionCard
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                sx={{
                  height: '100%',
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid rgba(0,0,0,0.08)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                    borderColor: 'rgba(0,0,0,0.12)'
                  }
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Box
                    sx={{
                      color: theme.palette.primary.main,
                      mb: 2,
                      display: 'inline-flex',
                      p: 2,
                      borderRadius: '12px',
                      background: alpha(theme.palette.primary.main, 0.1)
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 600, 
                      mb: 1, 
                      color: theme.palette.mode === 'dark' ? '#E8EAED' : '#1A1A1A' 
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: theme.palette.mode === 'dark' ? '#9AA0A6' : '#5F6368', 
                      lineHeight: 1.6 
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </MotionCard>
            </Grid>
          ))}
        </Grid>

        {/* Trust Badge */}
        <MotionBox
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          sx={{
            textAlign: 'center',
            mt: 8,
            color: 'rgba(255,255,255,0.8)'
          }}
        >
          <Typography variant="body2" sx={{ fontSize: '0.9rem' }}>
            Trusted by thousands of users worldwide
          </Typography>
        </MotionBox>
      </Container>
    </Box>
  );
}

