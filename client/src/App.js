import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PatientDashboard from './pages/PatientDashboard';
import DoctorProfile from './pages/DoctorProfile';
import AppointmentForm from './pages/AppointmentForm';
import PatientProfile from './pages/PatientProfile';
import LoginPage from './pages/LoginPage';

function App() {
    return (
        <Router>
            <div>
                <Navbar />
                <Routes>
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/dashboard" element={<PatientDashboard />} />
                    <Route path="/doctor-profile" element={<DoctorProfile />} />
                    <Route path="/appointment" element={<AppointmentForm />} />
                    <Route path="/patient-profile" element={<PatientProfile />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
