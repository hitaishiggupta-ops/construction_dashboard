import React, { useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Chip, Typography, Box, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material';

const Projects = () => {

  // ✅ State for projects
  const [projects, setProjects] = useState([
    { id: 1, name: 'High-rise Building A', status: 'In Progress', workers: 45, budget: '$2.5M', deadline: '2024-06-30' },
    { id: 2, name: 'Bridge Construction', status: 'Completed', workers: 32, budget: '$1.8M', deadline: '2024-03-15' },
    { id: 3, name: 'Residential Complex', status: 'Planning', workers: 0, budget: '$4.2M', deadline: '2024-12-31' },
  ]);

  // ✅ Dialog open/close
  const [open, setOpen] = useState(false);

  // ✅ Form data
  const [newProject, setNewProject] = useState({
    name: '',
    status: '',
    workers: '',
    budget: '',
    deadline: ''
  });

  // ✅ Status color
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Completed':
        return { bg: '#dcfce7', color: '#166534' };
      case 'In Progress':
        return { bg: '#dbeafe', color: '#1e40af' };
      case 'Planning':
        return { bg: '#f1f5f9', color: '#475569' };
      default:
        return { bg: '#e5e7eb', color: '#374151' };
    }
  };

  // ✅ Handle input change
  const handleChange = (e) => {
    setNewProject({
      ...newProject,
      [e.target.name]: e.target.value
    });
  };

  // ✅ Add project
  const handleAddProject = () => {
    const projectToAdd = {
      ...newProject,
      id: projects.length + 1
    };

    setProjects([...projects, projectToAdd]);
    setOpen(false);

    // reset form
    setNewProject({
      name: '',
      status: '',
      workers: '',
      budget: '',
      deadline: ''
    });
  };

  return (
    <Box>

      {/* 🔥 Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          Projects
        </Typography>

        <Button
          variant="contained"
          sx={{ borderRadius: 2 }}
          onClick={() => setOpen(true)}
        >
          + Add Project
        </Button>
      </Box>

      {/* 🔥 Table */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
        }}
      >
        <Table>
          <TableHead>
            <TableRow sx={{ background: '#f8fafc' }}>
              <TableCell sx={{ fontWeight: 'bold' }}>Project Name</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Status</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Workers</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Budget</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Deadline</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {projects.map((project) => (
              <TableRow
                key={project.id}
                hover
                sx={{
                  '&:hover': {
                    backgroundColor: '#f1f5f9'
                  }
                }}
              >
                <TableCell>
                  <Typography fontWeight="500">
                    {project.name}
                  </Typography>
                </TableCell>

                <TableCell align="center">
                  <Chip
                    label={project.status}
                    sx={{
                      background: getStatusStyle(project.status).bg,
                      color: getStatusStyle(project.status).color,
                      fontWeight: 500
                    }}
                  />
                </TableCell>

                <TableCell align="center">{project.workers}</TableCell>
                <TableCell align="center">{project.budget}</TableCell>
                <TableCell align="center">{project.deadline}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 🔥 Dialog Form */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Project</DialogTitle>

        <DialogContent>
          <TextField
            label="Project Name"
            name="name"
            fullWidth
            margin="dense"
            value={newProject.name}
            onChange={handleChange}
          />

          <TextField
            label="Status (Completed / In Progress / Planning)"
            name="status"
            fullWidth
            margin="dense"
            value={newProject.status}
            onChange={handleChange}
          />

          <TextField
            label="Workers"
            name="workers"
            fullWidth
            margin="dense"
            value={newProject.workers}
            onChange={handleChange}
          />

          <TextField
            label="Budget"
            name="budget"
            fullWidth
            margin="dense"
            value={newProject.budget}
            onChange={handleChange}
          />

          <TextField
            label="Deadline"
            name="deadline"
            type="date"
            fullWidth
            margin="dense"
            InputLabelProps={{ shrink: true }}
            value={newProject.deadline}
            onChange={handleChange}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddProject}>
            Add
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
};

export default Projects;
