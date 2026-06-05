import React, { useState } from 'react';
import { TextField, Box, Typography } from '@mui/material';

const Step2ContactInfo = ({ data = {}, onNext, onError }) => {
  const [formData, setFormData] = useState({
    phone: '',
    alternatePhone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    ...data
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.phone || !formData.address) {
      onError('Phone number and address are required');
      return;
    }
    onNext(formData);
  };

  return (
    <Box component="form" id="step-form" onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom>Contact Information</Typography>
      
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, mb: 3 }}>
        <TextField
          required
          label="Phone Number *"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
        <TextField
          label="Alternate Phone"
          value={formData.alternatePhone}
          onChange={(e) => setFormData({ ...formData, alternatePhone: e.target.value })}
        />
      </Box>

      <TextField
        fullWidth
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        sx={{ mb: 3 }}
      />

      <TextField
        required
        fullWidth
        label="Full Address *"
        multiline
        rows={2}
        value={formData.address}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
        sx={{ mb: 3 }}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 3 }}>
        <TextField label="City" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} />
        <TextField label="State" value={formData.state} onChange={(e) => setFormData({ ...formData, state: e.target.value })} />
        <TextField label="Pincode" value={formData.pincode} onChange={(e) => setFormData({ ...formData, pincode: e.target.value })} />
      </Box>
    </Box>
  );
};

export default Step2ContactInfo;