import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  Switch,
  ListItemSecondaryAction,
  Divider,
  Button,
  Alert,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton
} from '@mui/material';
import {
  Settings as SettingsIcon,
  IntegrationInstructions,
  People,
  Analytics,
  EmojiEvents,
  SmartToy
} from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';
import { useNotifications } from '../hooks/useNotifications';
import { getFeatureSupport } from '../utils/featureDetection';
import NotificationValueModal from '../components/NotificationValueModal';
import NotificationTimingModal from '../components/NotificationTimingModal';
import { integrationService, Integration } from '../services/integrationService';
import { useAuth } from '../contexts/AuthContext';
import GamificationDisplay from '../components/GamificationDisplay';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function Settings() {
  const { mode, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const {
    permission,
    preferences,
    showValueModal,
    showTimingModal,
    requestPermission,
    proceedToTiming,
    proceedToPermission,
    unsubscribe,
    setShowValueModal,
    setShowTimingModal,
    setPreferences
  } = useNotifications();
  const features = getFeatureSupport();

  useEffect(() => {
    loadIntegrations();
  }, []);

  const loadIntegrations = async () => {
    if (!user) return;
    const result = await integrationService.getIntegrations(user.id);
    setIntegrations(result);
  };

  const handleIntegrationToggle = async (integrationId: string, enabled: boolean) => {
    if (!user) return;
    if (enabled) {
      await integrationService.connectIntegration(user.id, integrationId);
    } else {
      await integrationService.disconnectIntegration(user.id, integrationId);
    }
    loadIntegrations();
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
        Settings
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab icon={<SettingsIcon />} label="General" />
          <Tab icon={<IntegrationInstructions />} label="Integrations" />
          <Tab icon={<People />} label="Team" />
          <Tab icon={<Analytics />} label="Analytics" />
          <Tab icon={<EmojiEvents />} label="Gamification" />
          <Tab icon={<SmartToy />} label="AI" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <GamificationDisplay />
        <List>
        <ListItem>
          <ListItemText
            primary="Dark Mode"
            secondary="Toggle between light and dark theme"
          />
          <ListItemSecondaryAction>
            <Switch
              edge="end"
              checked={mode === 'dark'}
              onChange={toggleTheme}
            />
          </ListItemSecondaryAction>
        </ListItem>

        <Divider />

        <ListItem>
          <ListItemText
            primary="Push Notifications"
            secondary={
              permission === 'granted'
                ? 'Notifications enabled'
                : permission === 'denied'
                ? 'Notifications blocked'
                : 'Enable push notifications'
            }
          />
          <ListItemSecondaryAction>
            {permission === 'granted' ? (
              <Button onClick={unsubscribe} size="small">
                Disable
              </Button>
            ) : (
              <Button onClick={requestPermission} size="small" disabled={!features.pushNotifications}>
                Enable
              </Button>
            )}
          </ListItemSecondaryAction>
        </ListItem>

        {permission === 'granted' && (
          <>
            <ListItem>
              <ListItemText
                primary="Scheduled Notifications"
                secondary="Receive notifications at scheduled times"
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={preferences.scheduled}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      scheduled: e.target.checked
                    })
                  }
                />
              </ListItemSecondaryAction>
            </ListItem>

            <ListItem>
              <ListItemText
                primary="Task Notifications"
                secondary="Notifications for task updates"
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={preferences.categories.tasks}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      categories: {
                        ...preferences.categories,
                        tasks: e.target.checked
                      }
                    })
                  }
                />
              </ListItemSecondaryAction>
            </ListItem>

            <ListItem>
              <ListItemText
                primary="Reminder Notifications"
                secondary="Notifications for task reminders"
              />
              <ListItemSecondaryAction>
                <Switch
                  edge="end"
                  checked={preferences.categories.reminders}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      categories: {
                        ...preferences.categories,
                        reminders: e.target.checked
                      }
                    })
                  }
                />
              </ListItemSecondaryAction>
            </ListItem>
          </>
        )}

        <Divider />

        <ListItem>
          <ListItemText
            primary="Feature Support"
            secondary="Browser capabilities"
          />
        </ListItem>

        <Box sx={{ px: 2, pb: 2 }}>
          <Alert severity={features.serviceWorker ? 'success' : 'warning'} sx={{ mb: 1 }}>
            Service Worker: {features.serviceWorker ? 'Supported' : 'Not Supported'}
          </Alert>
          <Alert severity={features.backgroundSync ? 'success' : 'info'} sx={{ mb: 1 }}>
            Background Sync: {features.backgroundSync ? 'Supported' : 'Not Supported'}
          </Alert>
          <Alert severity={features.pushNotifications ? 'success' : 'info'} sx={{ mb: 1 }}>
            Push Notifications: {features.pushNotifications ? 'Supported' : 'Not Supported'}
          </Alert>
          <Alert severity={features.indexedDB ? 'success' : 'error'} sx={{ mb: 1 }}>
            IndexedDB: {features.indexedDB ? 'Supported' : 'Not Supported'}
          </Alert>
        </Box>
      </List>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Integrations
        </Typography>
        <Grid container spacing={2}>
          {integrations.map((integration) => (
            <Grid item xs={12} sm={6} key={integration.id}>
              <Card sx={{ borderRadius: '12px' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        <span style={{ marginRight: 8 }}>{integration.icon}</span>
                        {integration.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {integration.description}
                      </Typography>
                    </Box>
                    <Switch
                      checked={integration.enabled}
                      onChange={(e) => handleIntegrationToggle(integration.id, e.target.checked)}
                    />
                  </Box>
                  {integration.connected && (
                    <Chip label="Connected" size="small" color="success" />
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Team Collaboration
        </Typography>
        <Alert severity="info" sx={{ borderRadius: '12px' }}>
          Team features coming soon! Invite team members, assign tasks, and collaborate in real-time.
        </Alert>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Analytics & Insights
        </Typography>
        <Alert severity="info" sx={{ borderRadius: '12px' }}>
          View detailed analytics, productivity trends, and forecasting on the main dashboard.
        </Alert>
      </TabPanel>

      <TabPanel value={tabValue} index={4}>
        <GamificationDisplay />
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, mt: 3 }}>
          Achievements
        </Typography>
        <Alert severity="info" sx={{ borderRadius: '12px' }}>
          Complete tasks to unlock achievements and level up! Your progress is tracked automatically.
        </Alert>
      </TabPanel>

      <TabPanel value={tabValue} index={5}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          AI Features
        </Typography>
        <List>
          <ListItem>
            <ListItemText
              primary="AI Task Suggestions"
              secondary="Get intelligent task recommendations based on your patterns"
            />
            <ListItemSecondaryAction>
              <Switch defaultChecked />
            </ListItemSecondaryAction>
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Smart Prioritization"
              secondary="Automatically prioritize tasks using AI"
            />
            <ListItemSecondaryAction>
              <Switch defaultChecked />
            </ListItemSecondaryAction>
          </ListItem>
          <ListItem>
            <ListItemText
              primary="Natural Language Processing"
              secondary="Create tasks using natural language"
            />
            <ListItemSecondaryAction>
              <Switch defaultChecked />
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </TabPanel>

      <NotificationValueModal
        open={showValueModal}
        onClose={() => setShowValueModal(false)}
        onProceed={proceedToTiming}
      />

      <NotificationTimingModal
        open={showTimingModal}
        onClose={() => setShowTimingModal(false)}
        onProceed={proceedToPermission}
      />
    </Container>
  );
}

