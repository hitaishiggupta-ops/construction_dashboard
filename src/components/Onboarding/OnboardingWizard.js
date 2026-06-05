import React, { useState } from 'react';
import {
  Container, Paper, Stepper, Step, StepLabel, Button, Box,
  Typography, CircularProgress, Alert
} from '@mui/material';

import Step1PersonalInfo from './Step1PersonalInfo';
import Step2ContactInfo from './Step2ContactInfo';
import Step3EmergencyContact from './Step3EmergencyContact';
import Step4SkillsCertifications from './Step4SkillsCertifications';
import Step5BankDetails from './Step5BankDetails';
import Step6Documents from './Step6Documents';
import Step7Confirmation from './Step7Confirmation';

const steps = [
  'Personal Information',
  'Contact Details',
  'Emergency Contact',
  'Skills & Certifications',
  'Bank Details',
  'Upload Documents',
  'Review & Submit'
];

const OnboardingWizard = ({ onComplete }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [workerData, setWorkerData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const StepComponents = [
    Step1PersonalInfo,
    Step2ContactInfo,
    Step3EmergencyContact,
    Step4SkillsCertifications,
    Step5BankDetails,
    Step6Documents
  ];

  const stepKeys = [
    'personal',
    'contact',
    'emergency',
    'skills',
    'bank',
    'documents'
  ];

  const isLastStep = activeStep === steps.length - 1;
  const CurrentStep = StepComponents[activeStep];

  // NEXT
  const handleNext = (data) => {
    setError('');
    setWorkerData((prev) => ({
      ...prev,
      [stepKeys[activeStep]]: data
    }));
    setActiveStep((prev) => prev + 1);
  };

  // BACK
  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  // 🔥 FINAL SUBMIT (API)
  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/workers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(workerData)
      });

      const data = await res.json();
      console.log('Saved:', data);

      onComplete(); // redirect
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to save worker');
    }

    setLoading(false);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight="bold" align="center" mb={4}>
          New Worker Onboarding
        </Typography>

        {/* Stepper */}
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Error */}
        {error && <Alert severity="error">{error}</Alert>}

        {/* Step Content */}
        {isLastStep ? (
          <Step7Confirmation
            workerData={workerData}
            onSubmit={handleSubmit}
          />
        ) : (
          <CurrentStep
            data={workerData[stepKeys[activeStep]] || {}}
            onNext={handleNext}
            onError={setError}
          />
        )}

        {/* Buttons */}
        {!isLastStep && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button disabled={activeStep === 0} onClick={handleBack}>
              Back
            </Button>

            <Button
              variant="contained"
              onClick={() =>
                document.getElementById('step-form')?.requestSubmit()
              }
            >
              Next
            </Button>
          </Box>
        )}

        {isLastStep && loading && (
          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <CircularProgress />
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default OnboardingWizard;
