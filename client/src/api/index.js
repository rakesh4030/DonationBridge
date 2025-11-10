import axios from 'axios';

// Set config defaults when creating the instance
const API = axios.create({ baseURL: 'http://localhost:5000/api' }); // Your backend URL

// IMPORTANT: Add interceptor to include token in requests
API.interceptors.request.use((req) => {
  const storedData = localStorage.getItem('user');
  if (storedData) {
    const userInfo = JSON.parse(storedData);
    if (userInfo?.token) {
      req.headers.Authorization = `Bearer ${userInfo.token}`;
    }
  }
  return req;
});

// Auth
export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);
export const getMe = () => API.get('/auth/me');


// Donations
export const createDonation = (donationData) => API.post('/donations', donationData);
export const fetchMyDonations = () => API.get('/donations/my');
export const fetchAvailableDonations = () => API.get('/donations/available');


// --- ADD THIS FUNCTION ---
/**
 * Sends a request for an organization to accept a specific donation.
 * @param {string} donationId - The ID of the donation to accept.
 * @param {object} [data={}] - Optional data to send in the request body (e.g., { notes: '...' }).
 * @returns {Promise} Axios Promise
 */
export const acceptDonation = (donationId, data = {}) => {
  if (!donationId) {
    return Promise.reject(new Error("donationId is required for acceptDonation"));
  }
  // Use PUT request to the specific accept endpoint
  return API.put(`/donations/${donationId}/accept`, data);
};
// --- END OF ADDED FUNCTION ---
// Organizations
export const fetchOrganizations = () => API.get('/organizations');

// Add other API calls as needed