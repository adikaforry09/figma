import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import QueuePage from './pages/QueuePage';
import DoctorsPage from './pages/DoctorsPage';
import AppointmentsPage from './pages/AppointmentsPage';
import AppointmentDetailsPage from './pages/AppointmentDetailsPage';
import ReschedulePage from './pages/ReschedulePage';
import LabPage from './pages/LabPage';
import McuPage from './pages/McuPage';
import HistoryPage from './pages/HistoryPage';
import RecordsDownloadPage from './pages/RecordsDownloadPage';
import RecordsPreviewPage from './pages/RecordsPreviewPage';
import AccountSettingsPage from './pages/AccountSettingsPage';
import ChangePasswordPage from './pages/ChangePasswordPage';
import NotificationsPage from './pages/NotificationsPage';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/queue" element={<QueuePage />} />
              <Route path="/doctors" element={<DoctorsPage />} />
              <Route path="/appointments" element={<AppointmentsPage />} />
              <Route path="/appointments/details/:id" element={<AppointmentDetailsPage />} />
              <Route path="/appointments/reschedule/:id" element={<ReschedulePage />} />
              <Route path="/lab" element={<LabPage />} />
              <Route path="/mcu" element={<McuPage />} />
              <Route path="/history" element={<HistoryPage />} />
              <Route path="/records/download" element={<RecordsDownloadPage />} />
              <Route path="/records/preview/:id" element={<RecordsPreviewPage />} />
              <Route path="/account/settings" element={<AccountSettingsPage />} />
              <Route path="/account/change-password" element={<ChangePasswordPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;