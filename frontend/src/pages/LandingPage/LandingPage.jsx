import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Shield, Zap, ArrowRight, Camera, CheckCircle } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-container">
            <section className="hero-section">
                <div className="hero-content fade-in">
                    <div className="badge">AI-Powered Urban Maintenance</div>
                    <h1>Fix Your City with <span>Antigravity</span> AI</h1>
                    <p>
                        The smartest way to report civic issues. Just snap, upload, and let our AI
                        categorize, validate, and route your complaint to the right department.
                    </p>
                    <div className="hero-btns">
                        <button className="btn btn-primary lg" onClick={() => navigate('/')}>
                            Report as Guest <ArrowRight size={18} />
                        </button>
                        <button className="btn btn-outline lg" onClick={() => navigate('/login')}>
                            Login / Register
                        </button>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="visual-card floating">
                        <Camera size={40} className="icon" />
                        <h3>Snap & Send</h3>
                        <p>Automatic pothole & garbage detection.</p>
                    </div>
                    <div className="visual-card floating delay-1">
                        <MapPin size={40} className="icon secondary" />
                        <h3>Smart Routing</h3>
                        <p>Directly to local authorities.</p>
                    </div>
                </div>
            </section>

            <section className="features-section">
                <h2>How It Works</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <Zap size={32} className="f-icon" />
                        <h3>Real-time AI Validation</h3>
                        <p>Our vision model confirms the issue instantly, filtering out spam.</p>
                    </div>
                    <div className="feature-card">
                        <Shield size={32} className="f-icon" />
                        <h3>Authority Dashboards</h3>
                        <p>Customized views for departments like Roads, Sanitation, and Water.</p>
                    </div>
                    <div className="feature-card">
                        <CheckCircle size={32} className="f-icon" />
                        <h3>Smart Prioritization</h3>
                        <p>AI ranks issues by severity and impact to maximize city efficiency.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
