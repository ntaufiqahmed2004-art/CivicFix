import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, MessageSquare, Clock, MapPin, CheckCircle2, Search, Filter } from 'lucide-react';
import './CitizenDashboard.css';

const CitizenDashboard = () => {
    const [myComplaints, setMyComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('RAISED'); // RAISED, REVIEWED, RESOLVED
    const email = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName');

    useEffect(() => {
        fetchMyIssues();
    }, [email, activeTab]);

    const fetchMyIssues = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`http://localhost:8080/api/complaints/my?email=${email}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });

            let filtered = res.data;
            if (activeTab === 'RAISED') {
                filtered = filtered.filter(c => c.status === 'SUBMITTED');
            } else if (activeTab === 'REVIEWED') {
                filtered = filtered.filter(c => c.status === 'REVIEWED' || c.status === 'IN_PROGRESS');
            } else if (activeTab === 'RESOLVED') {
                filtered = filtered.filter(c => c.status === 'RESOLVED');
            }

            setMyComplaints(filtered);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusClass = (status) => {
        return `status-badge ${status.toLowerCase().replace('_', '-')}`;
    };

    return (
        <div className="citizen-container fade-in">
            <header className="dash-header">
                <div>
                    <h1>Welcome, {userName || 'Citizen'}</h1>
                    <p>Track your contributions to a better city.</p>
                </div>
            </header>

            <div className="tab-navigation">
                <button
                    className={activeTab === 'RAISED' ? 'active' : ''}
                    onClick={() => setActiveTab('RAISED')}
                >
                    Raised Complaints
                </button>
                <button
                    className={activeTab === 'REVIEWED' ? 'active' : ''}
                    onClick={() => setActiveTab('REVIEWED')}
                >
                    Reviewed Complaints
                </button>
                <button
                    className={activeTab === 'RESOLVED' ? 'active' : ''}
                    onClick={() => setActiveTab('RESOLVED')}
                >
                    Resolved Complaints
                </button>
            </div>

            {loading ? (
                <div className="loading">Syncing with Municipal Server...</div>
            ) : myComplaints.length === 0 ? (
                <div className="empty-state card">
                    <Package size={60} className="empty-icon" />
                    <h3>No items found</h3>
                    <p>Issues in this category will appear here once updated by authorities.</p>
                </div>
            ) : (
                <div className="issues-list">
                    {myComplaints.map(issue => (
                        <div key={issue.id} className="issue-item card">
                            <div className="issue-main">
                                <div className="issue-header">
                                    <h3>{issue.title}</h3>
                                    <span className={getStatusClass(issue.status)}>
                                        {issue.status}
                                    </span>
                                </div>
                                <div className="issue-body">
                                    {issue.imageUrl && (
                                        <div className="issue-thumb">
                                            <img src={issue.imageUrl} alt="Issue" />
                                        </div>
                                    )}
                                    <div className="issue-details">
                                        <p className="issue-desc">{issue.description}</p>
                                        <div className="issue-meta">
                                            <span className="meta-item"><Clock size={16} /> {new Date(issue.createdAt).toLocaleDateString()}</span>
                                            <span className="meta-item"><MapPin size={16} /> {issue.location || 'Reported Location'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="issue-update">
                                <h4>Authority Feedback</h4>
                                <div className="update-content">
                                    <MessageSquare size={18} />
                                    <span>
                                        {issue.status === 'SUBMITTED'
                                            ? 'Awaiting departmental review.'
                                            : issue.status === 'RESOLVED'
                                                ? 'Issue fixed! Thank you for your report.'
                                                : `Scheduled for resolution. ETA: ${issue.etaDate || 'Pending'}`}
                                    </span>
                                </div>
                                {issue.aiValidated && (
                                    <div className="ai-notice">
                                        <CheckCircle2 size={14} /> AI Verified
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CitizenDashboard;
