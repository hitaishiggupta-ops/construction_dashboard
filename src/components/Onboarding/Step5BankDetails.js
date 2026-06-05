import React, { useState } from 'react';
import { TextField, Box, Typography } from '@mui/material';

const Step5BankDetails = ({ data = {}, onNext, onError }) => {
  const [formData, setFormData] = useState({
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    accountHolderName: '',
    branch: '',
    ...data
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.bankName || !formData.accountNumber) {
      onError('Bank name and account number are required');
      return;
    }
    onNext(formData);
  };

  return (
    <Box component="form" id="step-form" onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom>Bank Account Details</Typography>
      
      <TextField
        required
        fullWidth
        label="Bank Name *"
        value={formData.bankName}
        onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
        sx={{ mb: 3 }}
      />

      <TextField
        required
        fullWidth
        label="Account Holder Name *"
        value={formData.accountHolderName}
        onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
        sx={{ mb: 3 }}
      />

      <TextField
        required
        fullWidth
        label="Account Number *"
        value={formData.accountNumber}
        onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
        sx={{ mb: 3 }}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
        <TextField
          label="IFSC Code"
          value={formData.ifscCode}
          onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
        />
        <TextField
          label="Branch"
          value={formData.branch}
          onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
        />
      </Box>
    </Box>
  );
};

export default Step5BankDetails;