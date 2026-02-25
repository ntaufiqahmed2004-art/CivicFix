import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// Add token to requests if available
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const reportComplaint = (data) => API.post('/complaints/report', data);
export const getAllComplaints = (sorted = false, department = '', location = '') =>
    API.get(`/complaints/all?sorted=${sorted}&department=${department}&location=${location}`);
export const getMyComplaints = (email) => API.get(`/complaints/my?email=${email}`);
export const updateComplaintStatus = (id, status, etaDate) =>
    API.put(`/complaints/${id}/status`, { status, etaDate });

export const login = (credentials) => API.post('/auth/login', credentials);
export const signup = (data) => API.post('/auth/signup', data);

export default API;
