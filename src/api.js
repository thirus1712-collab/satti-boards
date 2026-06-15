import axios from 'axios';

// Create an instance pointing to your local backend server
const API = axios.create({
  baseURL: 'http://localhost:5173/api', // Replace with your backend port if different
});

export default API;                                   