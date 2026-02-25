import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Building } from 'lucide-react';
import axios from 'axios';
import './GuestReport.css';

const GuestReport = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        email: '',
        latitude: null,
        longitude: null,
        imageUrl: '',
        department: '',
        location: ''
    });
    const [loading, setLoading] = useState(false);
    const [aiValidating, setAiValidating] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'error', 'invalid'
    const [aiFeedback, setAiFeedback] = useState('');

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setFormData(prev => ({
                        ...prev,
                        latitude: pos.coords.latitude,
                        longitude: pos.coords.longitude
                    }));
                },
                (err) => console.error("Geolocation failed", err)
            );
        }
    }, []);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setAiValidating(true);
        const fileData = new FormData();
        fileData.append('file', file);

        try {
            const response = await axios.post('http://localhost:8080/api/files/upload', fileData);
            setFormData(prev => ({ ...prev, imageUrl: response.data.url }));
            setStatus(null);
        } catch (err) {
            console.error("Upload failed", err);
            setStatus('error');
        } finally {
            setAiValidating(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8080/api/complaints/report', {
                ...formData,
                reporterEmail: formData.email,
                status: 'SUBMITTED'
            });

            const result = response.data;
            setAiFeedback(result.aiValidationResult);

            if (result.aiValidated) {
                setStatus('success');
            } else {
                setStatus('invalid');
            }

            setFormData({
                title: '',
                description: '',
                email: '',
                latitude: formData.latitude,
                longitude: formData.longitude,
                imageUrl: '',
                department: '',
                location: ''
            });
        } catch (err) {
            setStatus('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="guest-report-container fade-in">
            <div className="report-card card">
                <h1>Report a Civic Issue</h1>
                <p className="subtitle">Snap a photo and let AI handle the routing.</p>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Issue Title</label>
                        <input
                            type="text"
                            placeholder="e.g., Deep pothole, Garbage overflow"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Description</label>
                        <textarea
                            placeholder="Describe the issue in detail..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        ></textarea>
                    </div>

                    <div className="grid-2">
                        <div className="input-group">
                            <label>Department</label>
                            <select
                                value={formData.department}
                                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                required
                            >
                                <option value="" disabled>Select Department</option>
                                <option value="Roads">Roads & Transport</option>
                                <option value="Sanitation">Sanitation</option>
                                <option value="Water">Water Supply</option>
                                <option value="Electricity">Electricity</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Location (City/Area)</label>
                            <input
                                type="text"
                                placeholder="Area Name"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Your Email</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>

                    <div className="upload-section">
                        <label className="upload-btn">
                            <Camera size={24} />
                            <span>{formData.imageUrl ? "Photo Uploaded" : "Upload Photo"}</span>
                            <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
                        </label>

                        {aiValidating && (
                            <div className="ai-badge processing">
                                <Loader2 className="spin" size={16} /> Uploading...
                            </div>
                        )}

                        {formData.imageUrl && (
                            <div className="preview-container">
                                <img src={formData.imageUrl} alt="Preview" className="img-preview" />
                            </div>
                        )}
                    </div>

                    <div className="location-badge">
                        <MapPin size={16} />
                        <span>
                            {formData.latitude
                                ? `${formData.latitude.toFixed(4)}, ${formData.longitude.toFixed(4)} (GPS Verified)`
                                : "Acquiring GPS Signal..."}
                        </span>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary submit-btn"
                        disabled={loading || aiValidating}
                    >
                        {loading ? <Loader2 className="spin" /> : <Send size={20} />}
                        Submit with AI Validation
                    </button>
                </form>

                {status === 'success' && (
                    <div className="modal-overlay">
                        <div className="modal card">
                            <CheckCircle2 size={48} className="success-icon" />
                            <h2>Issue Reported!</h2>
                            <p className="ai-status">{aiFeedback}</p>
                            <p>Your report has been successfully routed to the {formData.department} department.</p>
                            <button onClick={() => setStatus(null)} className="btn btn-primary">Great!</button>
                        </div>
                    </div>
                )}

                {status === 'invalid' && (
                    <div className="modal-overlay">
                        <div className="modal card">
                            <AlertCircle size={48} className="error-icon" />
                            <h2>AI Validation Warning</h2>
                            <p className="ai-status">{aiFeedback}</p>
                            <p>The system is unsure about this report. It will be reviewed manually.</p>
                            <button onClick={() => setStatus(null)} className="btn btn-primary">Okay</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GuestReport;
