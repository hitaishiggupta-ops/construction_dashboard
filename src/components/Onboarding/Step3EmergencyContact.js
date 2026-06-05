import React, { useState } from 'react';
import { TextField, Box, Typography } from '@mui/material';

const Step3EmergencyContact = ({ data = {}, onNext, onError }) => {
  const [formData, setFormData] = useState({
    emergencyName: '',
    relationship: '',
    emergencyPhone: '',
    emergencyAlternatePhone: '',
    ...data
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.emergencyName || !formData.emergencyPhone) {
      onError('Emergency contact name and phone are required');
      return;
    }
    onNext(formData);
  };

  return (
    <Box component="form" id="step-form" onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        Emergency Contact Information
      </Typography>
      
      <TextField
        required
        fullWidth
        label="Emergency Contact Name *"
        value={formData.emergencyName}
        onChange={(e) => setFormData({ ...formData, emergencyName: e.target.value })}
        sx={{ mb: 3 }}
      />

      <TextField
        required
        fullWidth
        label="Relationship *"
        value={formData.relationship}
        onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
        sx={{ mb: 3 }}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
        <TextField
          required
          label="Emergency Phone *"
          value={formData.emergencyPhone}
          onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
        />
        <TextField
          label="Alternate Phone"
          value={formData.emergencyAlternatePhone}
          onChange={(e) => setFormData({ ...formData, emergencyAlternatePhone: e.target.value })}
        />
      </Box>
    </Box>
  );
};

export default Step3EmergencyContact;