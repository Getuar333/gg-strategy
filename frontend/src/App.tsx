import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PublicOnlyRoute from './components/PublicOnlyRoute';
import Layout from './components/Layout';

import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import GroupLandingPage from './pages/GroupLandingPage';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import CalendarPage from './pages/CalendarPage';
import Settings from './pages/Settings';
import InformationPage from './pages/InformationPage';
import ClockStudioPage from './pages/ClockStudioPage';
import AIAssistantPage from './pages/AIAssistantPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<PublicOnlyRoute><LoginPage /></PublicOnlyRoute>} />
          <Route path="/register" element={<PublicOnlyRoute><RegisterPage /></PublicOnlyRoute>} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Layout>
                  <Home />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/notes"
            element={
              <ProtectedRoute>
                <Layout>
                  <Home />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/calendar"
            element={
              <ProtectedRoute>
                <Layout>
                  <CalendarPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Layout>
                  <Settings />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/information"
            element={
              <ProtectedRoute>
                <Layout>
                  <InformationPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/clock-studio"
            element={
              <ProtectedRoute>
                <Layout>
                  <ClockStudioPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai-assistant"
            element={
              <ProtectedRoute>
                <Layout>
                  <AIAssistantPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<GroupLandingPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
