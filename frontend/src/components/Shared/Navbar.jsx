import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, User, LogOut, ShieldCheck, Home } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">
                    <MapPin size={28} className="logo-icon" />
                    <span>Civic<span>Fix</span></span>
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-item"><Home size={18} /> Home</Link>
                    <Link to="/report">Report Issue</Link>
                    {token ? (
                        <>
                            {role === 'ADMIN' ? (
                                <Link to="/admin" className="nav-item">
                                    <ShieldCheck size={18} /> Admin Panel
                                </Link>
                            ) : (
                                <Link to="/dashboard" className="nav-item">
                                    <User size={18} /> My Reports
                                </Link>
                            )}
                            <button onClick={handleLogout} className="logout-btn">
                                <LogOut size={18} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="login-link">Login</Link>
                            <Link to="/signup" className="signup-btn">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
