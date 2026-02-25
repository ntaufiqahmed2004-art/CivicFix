import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, CheckCircle, AlertTriangle, Filter, ArrowUpDown, Calendar, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('NOT_REVIEWED'); // NOT_REVIEWED, REVIEWED, RESOLVED
    const [selectedIssue, setSelectedIssue] = useState(null);

    const adminDept = localStorage.getItem('department');
    const adminLoc = localStorage.getItem('location');

    useEffect(() => {
        fetchComplaints();
    }, [activeTab]);

    const fetchComplaints = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:8080/api/complaints/all', {
                params: {
                    sorted: true,
                    department: adminDept,
                    location: adminLoc
                },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            let filtered = res.data;
            if (activeTab === 'NOT_REVIEWED') {
                filtered = filtered.filter(c => c.status === 'SUBMITTED');
            } else if (activeTab === 'REVIEWED') {
                filtered = filtered.filter(c => c.status === 'REVIEWED' || c.status === 'IN_PROGRESS');
            } else if (activeTab === 'RESOLVED') {
                filtered = filtered.filter(c => c.status === 'RESOLVED');
            }

            setComplaints(filtered);
        } catch (err) {
            console.error("Failed to fetch", err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await axios.put(`http://localhost:8080/api/complaints/${id}/status`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
            );
            fetchComplaints();
            setSelectedIssue(null);
        } catch (err) {
            alert("Update failed");
        }
    };

    return (
        <div className="admin-container fade-in">
            <header className="dashboard-header">
                <div>
                    <h1>Authority Dashboard: {adminDept || 'Public Works'}</h1>
                    <p>Managing issues for <strong>{adminLoc || 'All Jurisdictions'}</strong></p>
                </div>
                <div className="admin-profile">
                    <ShieldCheck size={20} />
                    <span>{localStorage.getItem('userName')}</span>
                </div>
            </header>

            <div className="tab-navigation">
                <button
                    className={activeTab === 'NOT_REVIEWED' ? 'active' : ''}
                    onClick={() => setActiveTab('NOT_REVIEWED')}
                >
                    New Requests <span className="count">{complaints.length}</span>
                </button>
                <button
                    className={activeTab === 'REVIEWED' ? 'active' : ''}
                    onClick={() => setActiveTab('REVIEWED')}
                >
                    In Progress
                </button>
                <button
                    className={activeTab === 'RESOLVED' ? 'active' : ''}
                    onClick={() => setActiveTab('RESOLVED')}
                >
                    Resolved
                </button>
            </div>

            <div className="admin-content">
                <div className="complaint-feed">
                    {loading ? (
                        <div className="loader">Loading feed...</div>
                    ) : complaints.length === 0 ? (
                        <div className="empty-state">No issues in this category.</div>
                    ) : (
                        complaints.map(item => (
                            <div key={item.id} className="feed-card card">
                                <div className="feed-image">
                                    <img src={item.imageUrl || 'https://via.placeholder.com/150'} alt="Issue" />
                                </div>
                                <div className="feed-info">
                                    <div className="feed-header">
                                        <h3>{item.title}</h3>
                                        <span className={`severity-badge ${item.severity.toLowerCase()}`}>
                                            {item.severity}
                                        </span>
                                    </div>
                                    <p className="description">{item.description}</p>
                                    <div className="feed-footer">
                                        <span className="location-info">
                                            <MapPin size={14} /> {item.location}
                                        </span>
                                        <button className="btn btn-outline sm" onClick={() => setSelectedIssue(item)}>
                                            View Details <ExternalLink size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {selectedIssue && (
                    <div className="details-overlay" onClick={() => setSelectedIssue(null)}>
                        <div className="details-modal card" onClick={e => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Issue Details</h2>
                                <button className="close-btn" onClick={() => setSelectedIssue(null)}>&times;</button>
                            </div>
                            <div className="modal-body">
                                <img src={selectedIssue.imageUrl} alt="Issue Full" className="detail-img" />
                                <div className="detail-grid">
                                    <div>
                                        <label>Title</label>
                                        <p>{selectedIssue.title}</p>
                                    </div>
                                    <div>
                                        <label>Reporter</label>
                                        <p>{selectedIssue.reporterEmail}</p>
                                    </div>
                                    <div>
                                        <label>Location</label>
                                        <p>{selectedIssue.location} ({selectedIssue.latitude}, {selectedIssue.longitude})</p>
                                    </div>
                                    <div>
                                        <label>AI Validation</label>
                                        <p className={selectedIssue.aiValidated ? 'text-success' : 'text-warning'}>
                                            {selectedIssue.aiValidationResult}
                                        </p>
                                    </div>
                                </div>
                                <div className="detail-description">
                                    <label>Full Description</label>
                                    <p>{selectedIssue.description}</p>
                                </div>

                                <div className="action-panel">
                                    <label>Update Status</label>
                                    <div className="status-btns">
                                        <button className="btn btn-outline" onClick={() => handleStatusChange(selectedIssue.id, 'REVIEWED')}>Mark Reviewed</button>
                                        <button className="btn btn-secondary" onClick={() => handleStatusChange(selectedIssue.id, 'IN_PROGRESS')}>Set In-Progress</button>
                                        <button className="btn btn-primary" onClick={() => handleStatusChange(selectedIssue.id, 'RESOLVED')}>Mark Resolved</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
