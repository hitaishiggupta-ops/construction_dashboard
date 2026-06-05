import React, { useState } from 'react';
import {
  Box, Typography, Button, List, ListItem, Chip, Paper
} from '@mui/material';
import { CloudUpload, CheckCircle, PictureAsPdf } from '@mui/icons-material';

const Step6Documents = ({ data = {}, onNext, onError }) => {
  const [uploadedFiles, setUploadedFiles] = useState(data.uploadedFiles || []);

  const handleFileUpload = (e, docType) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFiles((prev) => [
        ...prev,
        { name: file.name, type: docType }
      ]);
    }
  };

  // 🔥 THIS IS IMPORTANT (form submit handler)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (uploadedFiles.length === 0) {
      onError?.('Please upload at least one document');
      return;
    }

    onNext({ uploadedFiles });
  };

  const requiredDocs = [
    { type: 'Aadhar Card', icon: <PictureAsPdf /> },
    { type: 'PAN Card', icon: <PictureAsPdf /> },
    { type: 'Passport Photo', icon: <PictureAsPdf /> },
    { type: 'Medical Certificate', icon: <PictureAsPdf /> }
  ];

  return (
    <Box component="form" id="step-form" onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom>
        Upload Required Documents
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>
          Upload the following documents:
        </Typography>

        <List>
          {requiredDocs.map((doc) => (
            <ListItem key={doc.type} sx={{ py: 1 }}>
              <Chip icon={doc.icon} label={doc.type} color="primary" sx={{ mr: 2 }} />

              <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUpload />}
              >
                Upload {doc.type}
                <input
                  type="file"
                  hidden
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => handleFileUpload(e, doc.type)}
                />
              </Button>
            </ListItem>
          ))}
        </List>
      </Paper>

      {uploadedFiles.length > 0 && (
        <Box>
          <Typography variant="subtitle1" gutterBottom>
            Uploaded Files:
          </Typography>

          <Paper sx={{ p: 2 }}>
            {uploadedFiles.map((file, index) => (
              <Chip
                key={index}
                label={`${file.name} (${file.type})`}
                icon={<CheckCircle />}
                color="success"
                sx={{ m: 0.5 }}
              />
            ))}
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default Step6Documents;
