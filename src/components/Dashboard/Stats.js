import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { Construction, People, Assignment, Timeline } from '@mui/icons-material';

const Stats = () => {
  const stats = [
    { title: 'Total Projects', value: '24', icon: Construction, color: '#6366f1' },
    { title: 'Active Workers', value: '156', icon: People, color: '#22c55e' },
    { title: 'Completed', value: '18', icon: Timeline, color: '#f59e0b' },
    { title: 'Pending Tasks', value: '12', icon: Assignment, color: '#ef4444' },
  ];

  return (
    <>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                  p: 2
                }}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <Box>
                      <Typography color="text.secondary" fontSize={14}>
                        {stat.title}
                      </Typography>

                      <Typography variant="h4" fontWeight="bold">
                        {stat.value}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        background: stat.color,
                        borderRadius: 2,
                        p: 1,
                        color: '#fff'
                      }}
                    >
                      <Icon />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};

export default Stats;
