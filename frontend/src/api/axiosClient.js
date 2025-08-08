// frontend/src/api/axiosClient.js
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true
});

// Intercepteur pour ajouter le token
axiosClient.interceptors.request.use(config => {
  const token = localStorage.getItem('token') || localStorage.getItem('accessToken');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.error('Aucun token trouvé dans localStorage');
    // Vous pouvez rediriger vers /login ici si besoin
  }
  
  return config;
});

// Intercepteur pour gérer les erreurs
axiosClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosClient;