import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock } from 'lucide-react';
import axios from 'axios';
import './Auth.css';

const Login = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', credentials);
            const data = response.data;

            localStorage.setItem('token', data.token);
            localStorage.setItem('role', data.role);
            localStorage.setItem('userEmail', data.email);
            localStorage.setItem('userName', data.name);
            localStorage.setItem('department', data.department);
            localStorage.setItem('location', data.location);

            if (data.role === 'ADMIN') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.response?.data || 'Login failed. Check credentials.');
        }
    };

    return (
        <div className="auth-container fade-in">
            <div className="auth-card card">
                <LogIn size={40} className="auth-icon" />
                <h1>Welcome Back</h1>
                <p>Login to track your reports and get updates.</p>

                {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-field">
                        <Mail size={20} />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                        />
                    </div>
                    <div className="input-field">
                        <Lock size={20} />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary auth-btn">Login</button>
                </form>
                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
                <div className="demo-hint" style={{ marginTop: '20px', padding: '10px', background: '#f1f5f9', borderRadius: '6px' }}>
                    <small>Default Admin: admin@civicfix.gov / admin123</small>
                </div>
            </div>
        </div>
    );
};

export default Login;
