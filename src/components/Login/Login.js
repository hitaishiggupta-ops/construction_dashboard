import React, { useState } from 'react';
import {
  Container, Paper, TextField, Button, Typography, Box, Alert,
  Avatar
} from '@mui/material';
import { LockOutlined } from '@mui/icons-material';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === 'workers' && password === '1234') {
      onLogin();
    } else {
      setError('Invalid credentials!');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3,
            textAlign: 'center'
          }}
        >
          {/* Logo */}
          <Avatar
            sx={{
              mx: 'auto',
              mb: 2,
              bgcolor: '#6366f1'
            }}
          >
            <LockOutlined />
          </Avatar>

          {/* Title */}
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Construction Dashboard
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Login to manage your projects & workers
          </Typography>

          {/* Error */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="normal"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              sx={{
                mt: 3,
                py: 1.2,
                borderRadius: 2,
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #667eea, #764ba2)'
              }}
            >
              Sign In
            </Button>

            {/* Demo */}
            <Typography
              variant="caption"
              display="block"
              sx={{ mt: 2, color: 'text.secondary' }}
            >
              Demo: workers / 1234
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
