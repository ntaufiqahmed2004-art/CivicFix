import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Shared/Navbar';
import LandingPage from './pages/LandingPage/LandingPage';
import GuestReport from './pages/GuestReport/GuestReport';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import CitizenDashboard from './pages/CitizenDashboard/CitizenDashboard';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';

function App() {
    return (
        <Router>
            <div className="app">
                <Navbar />
                <main className="container">
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/report" element={<GuestReport />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/dashboard" element={<CitizenDashboard />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
