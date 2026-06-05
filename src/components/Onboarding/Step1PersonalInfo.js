import React, { useState } from 'react';
import {
  TextField, FormControl, InputLabel, Select, MenuItem,
  Box, Typography
} from '@mui/material';

const Step1PersonalInfo = ({ data = {}, onNext, onError }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    nationality: '',
    employeeId: '',
    ...data
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.dateOfBirth) {
      onError('Please fill all required fields');
      return;
    }
    onNext(formData);
  };

  return (
    <Box component="form" id="step-form" onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom>Personal Information</Typography>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 3 }}>
        <TextField
          required
          label="First Name *"
          value={formData.firstName}
          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
        />
        <TextField
          required
          label="Last Name *"
          value={formData.lastName}
          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
        />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 3 }}>
        <TextField
          required
          label="Date of Birth (DD/MM/YYYY) *"
          placeholder="01/01/1990"
          value={formData.dateOfBirth}
          onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
        />
        <TextField
          label="Employee ID"
          value={formData.employeeId}
          onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
        />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
        <FormControl fullWidth>
          <InputLabel>Gender</InputLabel>
          <Select
            value={formData.gender}
            label="Gender"
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth>
          <InputLabel>Nationality</InputLabel>
          <Select
            value={formData.nationality}
            label="Nationality"
            onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
          >
            <MenuItem value="Indian">Indian</MenuItem>
            <MenuItem value="Nepali">Nepali</MenuItem>
            <MenuItem value="Bangladeshi">Bangladeshi</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );
};

export default Step1PersonalInfo;