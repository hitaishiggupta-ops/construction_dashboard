import React from 'react';
import {
  Box, Typography, Button, Divider,
  Paper, Avatar, Chip
} from '@mui/material';
import { Person } from '@mui/icons-material';

import { useNavigate } from 'react-router-dom';

const Step7Confirmation = ({ workerData, onSubmit }) => {
  const navigate = useNavigate();

  const getFullName = () => {
    const personal = workerData.personal || {};
    return `${personal.firstName || ''} ${personal.lastName || ''}`.trim();
  };

  return (
    <Box>
      <Typography variant="h5" align="center" gutterBottom color="success.main">
        🎉 Onboarding Complete!
      </Typography>

      <Paper sx={{ p: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ width: 80, height: 80, mr: 3 }}>
            <Person />
          </Avatar>

          <Box>
            <Typography variant="h4">
              {getFullName() || 'Unnamed Worker'}
            </Typography>
            <Chip label="Worker Onboarded" color="success" />
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="subtitle1">📞 {workerData.contact?.phone}</Typography>
        <Typography variant="subtitle1">📧 {workerData.contact?.email}</Typography>
        <Typography variant="subtitle1">💼 {workerData.skills?.primarySkill}</Typography>
      </Paper>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => navigate('/dashboard')}>
          Back
        </Button>

        <Button variant="contained" onClick={onSubmit}>
          Save & Finish
        </Button>
      </Box>
    </Box>
  );
};

export default Step7Confirmation;
