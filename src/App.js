import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate
} from 'react-router-dom';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import OnboardingWizard from './components/Onboarding/OnboardingWizard';

// 🔥 Modern Theme
const theme = createTheme({
  palette: {
    primary: { main: '#6366f1' },
    secondary: { main: '#0f172a' },
    background: {
      default: '#f1f5f9',
      paper: '#ffffff'
    },
    text: {
      primary: '#0f172a',
      secondary: '#64748b'
    }
  },
  typography: {
    fontFamily: 'Inter, sans-serif'
  },
  shape: {
    borderRadius: 12
  }
});

// 🔥 Routes
const AppRoutes = ({ isAuthenticated, handleLogin, handleLogout }) => {
  const navigate = useNavigate();

  return (
    <Routes>
      {/* Login */}
      <Route
        path="/login"
        element={
          !isAuthenticated
            ? <Login onLogin={handleLogin} />
            : <Navigate to="/dashboard" replace />
        }
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          isAuthenticated
            ? <Dashboard onLogout={handleLogout} />
            : <Navigate to="/login" replace />
        }
      />

      {/* Onboarding */}
      <Route
        path="/onboarding"
        element={
          isAuthenticated
            ? (
              <OnboardingWizard
                onComplete={() => navigate('/dashboard')}
              />
            )
            : <Navigate to="/login" replace />
        }
      />

      {/* Default */}
      <Route
        path="/"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Navigate to="/login" replace />
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  // 🔥 Persistent Auth
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('auth') === 'true'
  );

  const handleLogin = () => {
    localStorage.setItem('auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth');
    setIsAuthenticated(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppRoutes
          isAuthenticated={isAuthenticated}
          handleLogin={handleLogin}
          handleLogout={handleLogout}
        />
      </Router>
    </ThemeProvider>
  );
}

export default App;
