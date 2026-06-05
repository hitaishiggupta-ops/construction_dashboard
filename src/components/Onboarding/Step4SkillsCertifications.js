import React, { useState } from 'react';
import {
  TextField, FormControl, InputLabel, Select, MenuItem, Chip,
  Box, Typography, FormGroup, FormControlLabel, Checkbox
} from '@mui/material';

const skillsOptions = [
  'Carpenter', 'Mason', 'Electrician', 'Plumber', 'Welder',
  'Painter', 'Steel Fixer', 'Crane Operator', 'Supervisor'
];

const certifications = [
  'Safety Training', 'First Aid', 'Height Work', 'Heavy Machinery',
  'Electrical Safety', 'Fire Safety'
];

const Step4SkillsCertifications = ({ data = {}, onNext, onError }) => {
  const [formData, setFormData] = useState({
    primarySkill: '',
    yearsExperience: '',
    selectedSkills: [],
    certifications: [],
    ...data
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.primarySkill) {
      onError('Primary skill is required');
      return;
    }
    onNext(formData);
  };

  return (
    <Box component="form" id="step-form" onSubmit={handleSubmit}>
      <Typography variant="h6" gutterBottom>Skills & Certifications</Typography>
      
      <Box sx={{ mb: 3 }}>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Primary Skill</InputLabel>
          <Select
            required
            value={formData.primarySkill}
            label="Primary Skill"
            onChange={(e) => setFormData({ ...formData, primarySkill: e.target.value })}
          >
            {skillsOptions.map((skill) => (
              <MenuItem key={skill} value={skill}>{skill}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Years of Experience"
          type="number"
          value={formData.yearsExperience}
          onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
          sx={{ mb: 3 }}
        />
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" gutterBottom>Other Skills</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {skillsOptions.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              onClick={() => {
                const skills = formData.selectedSkills.includes(skill)
                  ? formData.selectedSkills.filter(s => s !== skill)
                  : [...formData.selectedSkills, skill];
                setFormData({ ...formData, selectedSkills: skills });
              }}
              color={formData.selectedSkills.includes(skill) ? 'primary' : 'default'}
              clickable
            />
          ))}
        </Box>
      </Box>

      <Box>
        <Typography variant="subtitle1" gutterBottom>Certifications</Typography>
        <FormGroup>
          {certifications.map((cert) => (
            <FormControlLabel
              key={cert}
              control={
                <Checkbox
                  checked={formData.certifications.includes(cert)}
                  onChange={(e) => {
                    const certs = e.target.checked
                      ? [...formData.certifications, cert]
                      : formData.certifications.filter(c => c !== cert);
                    setFormData({ ...formData, certifications: certs });
                  }}
                />
              }
              label={cert}
            />
          ))}
        </FormGroup>
      </Box>
    </Box>
  );
};

export default Step4SkillsCertifications;