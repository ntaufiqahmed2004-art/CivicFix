import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Building, MapPin } from 'lucide-react';
import axios from 'axios';
import './Auth.css';

const Signup = () => {
    const navigate = useNavigate();
    const [role, setRole] = useState('CITIZEN');
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        department: '',
        location: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/auth/signup', {
                ...formData,
                role: role
            });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data || 'Registration failed');
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card card">
                <UserPlus size={40} className="auth-icon" />
                <h1>Join CivicFix</h1>
                <p>Register as a {role === 'CITIZEN' ? 'Citizen' : 'Authority'}</p>

                <div className="role-toggle">
                    <button
                        type="button"
                        className={role === 'CITIZEN' ? 'active' : ''}
                        onClick={() => setRole('CITIZEN')}
                    >
                        Citizen
                    </button>
                    <button
                        type="button"
                        className={role === 'ADMIN' ? 'active' : ''}
                        onClick={() => setRole('ADMIN')}
                    >
                        Authority
                    </button>
                </div>

                {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-field">
                        <User size={20} />
                        <input
                            name="name"
                            type="text"
                            placeholder="Full Name"
                            required
                            onChange={handleChange}
                        />
                    </div>
                    <div className="input-field">
                        <Mail size={20} />
                        <input
                            name="email"
                            type="email"
                            placeholder="Email Address"
                            required
                            onChange={handleChange}
                        />
                    </div>
                    <div className="input-field">
                        <Lock size={20} />
                        <input
                            name="password"
                            type="password"
                            placeholder="Create Password"
                            required
                            onChange={handleChange}
                        />
                    </div>

                    {role === 'ADMIN' && (
                        <>
                            <div className="input-field">
                                <Building size={20} />
                                <select name="department" required onChange={handleChange} defaultValue="">
                                    <option value="" disabled>Select Department</option>
                                    <option value="Roads">Roads & Transport</option>
                                    <option value="Sanitation">Sanitation</option>
                                    <option value="Water">Water Supply</option>
                                    <option value="Electricity">Electricity</option>
                                </select>
                            </div>
                            <div className="input-field">
                                <MapPin size={20} />
                                <input
                                    name="location"
                                    type="text"
                                    placeholder="Jurisdiction/Location"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn btn-primary auth-btn">Create Account</button>
                </form>
                <p className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
