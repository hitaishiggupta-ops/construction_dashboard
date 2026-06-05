import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, IconButton, Drawer, Box, List, ListItem,
  ListItemIcon, ListItemText, Divider, Paper, Grid, Avatar
} from '@mui/material';
import {
  Menu, Home, Construction, Assignment, People, ExitToApp
} from '@mui/icons-material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

import Projects from './Projects';
import Workers from './Workers';

const Dashboard = ({ onLogout }) => {
  const [selectedTab, setSelectedTab] = React.useState('stats');
  const [workersList, setWorkersList] = React.useState([]);

  const navigate = useNavigate();
  const drawerWidth = 240;

  // 🔥 API
  React.useEffect(() => {
    fetch('http://localhost:5000/api/workers')
      .then(res => res.json())
      .then(data => setWorkersList(data))
      .catch(err => console.error(err));
  }, []);

  const menuItems = [
    { text: 'Dashboard', icon: <Home />, tab: 'stats' },
    { text: 'Projects', icon: <Assignment />, tab: 'projects' },
    { text: 'Workers', icon: <People />, tab: 'workers' },
    { text: 'Equipment', icon: <Construction />, tab: 'equipment' },
    { text: 'Onboard Worker', icon: <PersonAddIcon />, path: '/onboarding' },
  ];

  const drawer = (
    <Box>
      <Toolbar sx={{ justifyContent: 'center' }}>
        <Typography variant="h6" fontWeight="bold">
          Nailed It
        </Typography>
      </Toolbar>

      <Divider />

      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.text}
            selected={selectedTab === item.tab}
            onClick={() => {
              if (item.path) navigate(item.path);
              else setSelectedTab(item.tab);
            }}
            sx={{
              mx: 1,
              borderRadius: 2,
              '&.Mui-selected': {
                background: '#e0e7ff',
                color: '#4338ca'
              }
            }}
          >
            <ListItemIcon sx={{ color: 'inherit' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>

      <Divider />

      <List>
        <ListItem button onClick={onLogout}>
          <ListItemIcon><ExitToApp /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', background: '#f1f5f9' }}>
      
      {/* NAVBAR */}
      <AppBar
        position="fixed"
        sx={{
          background: '#ffffff',
          color: '#0f172a',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        }}
      >
        <Toolbar>
          <IconButton>
            <Menu />
          </IconButton>
          <Typography variant="h6" fontWeight="600">
            Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            background: '#ffffff',
            borderRight: '1px solid #e2e8f0'
          }
        }}
      >
        {drawer}
      </Drawer>

      {/* MAIN */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          mt: '64px'
        }}
      >
        {selectedTab === 'stats' && (
          <>
            <Typography variant="h5" fontWeight="600" mb={3}>
              Overview
            </Typography>

            <Grid container spacing={3}>
              
              {/* Workers */}
              <Grid item xs={12} sm={4}>
                <Paper sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                }}>
                  <Box display="flex" justifyContent="space-between">
                    <Box>
                      <Typography color="text.secondary">
                        Total Workers
                      </Typography>
                      <Typography variant="h4">
                        {workersList.length}
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: '#e0e7ff', color: '#4338ca' }}>
                      <People />
                    </Avatar>
                  </Box>
                </Paper>
              </Grid>

              {/* Projects */}
              <Grid item xs={12} sm={4}>
                <Paper sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                }}>
                  <Box display="flex" justifyContent="space-between">
                    <Box>
                      <Typography color="text.secondary">
                        Projects
                      </Typography>
                      <Typography variant="h4">5</Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: '#dcfce7', color: '#16a34a' }}>
                      <Assignment />
                    </Avatar>
                  </Box>
                </Paper>
              </Grid>

              {/* Active */}
              <Grid item xs={12} sm={4}>
                <Paper sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
                }}>
                  <Box display="flex" justifyContent="space-between">
                    <Box>
                      <Typography color="text.secondary">
                        Active Workers
                      </Typography>
                      <Typography variant="h4">
                        {workersList.length}
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: '#fee2e2', color: '#dc2626' }}>
                      <Construction />
                    </Avatar>
                  </Box>
                </Paper>
              </Grid>

            </Grid>
          </>
        )}

        {selectedTab === 'projects' && <Projects />}
        {selectedTab === 'workers' && <Workers />}
        {selectedTab === 'equipment' && (
          <Typography>Coming Soon...</Typography>
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;
