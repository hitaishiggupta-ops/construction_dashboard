import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography,
  Avatar, Chip, IconButton
} from '@mui/material';
import { Engineering, Delete } from '@mui/icons-material';

const Workers = () => {
  const [workers, setWorkers] = React.useState([]);

  // 🔥 Fetch from backend
  React.useEffect(() => {
    fetch('http://localhost:5000/api/workers')
      .then(res => res.json())
      .then(data => setWorkers(data))
      .catch(err => console.error(err));
  }, []);

  // 🔥 Delete Worker
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/workers/${id}`, {
        method: 'DELETE'
      });

      setWorkers(workers.filter(w => w._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusStyle = (status) => {
    return status === 'Active'
      ? { bg: '#dcfce7', color: '#166534' }
      : { bg: '#fef3c7', color: '#92400e' };
  };

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
        Workers
      </Typography>

      <Grid container spacing={3}>
        {workers.length === 0 ? (
          <Typography>No workers found.</Typography>
        ) : (
          workers.map((worker) => (
            <Grid item xs={12} sm={6} md={4} key={worker._id}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>

                  {/* Header */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ mr: 2 }}>
                        <Engineering />
                      </Avatar>

                      <Box>
                        <Typography fontWeight="bold">
                          {worker.personal?.firstName} {worker.personal?.lastName}
                        </Typography>

                        <Typography variant="body2">
                          {worker.skills?.primarySkill}
                        </Typography>
                      </Box>
                    </Box>

                    <IconButton onClick={() => handleDelete(worker._id)} color="error">
                      <Delete />
                    </IconButton>
                  </Box>

                  {/* Contact */}
                  <Typography variant="body2" sx={{ mt: 2 }}>
                    📞 {worker.contact?.phone}
                  </Typography>

                  <Typography variant="body2">
                    📧 {worker.contact?.email}
                  </Typography>

                  {/* Status */}
                  <Chip
                    label={worker.personal?.status || 'Active'}
                    sx={{
                      mt: 2,
                      background: getStatusStyle(worker.personal?.status || 'Active').bg,
                      color: getStatusStyle(worker.personal?.status || 'Active').color
                    }}
                  />

                  {/* Skills */}
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {worker.skills?.skillsList?.map((skill, i) => (
                      <Chip key={i} label={skill} size="small" />
                    ))}
                  </Box>

                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
};

export default Workers;
