import axiosClient from "./axiosClient";

// Configuration des intercepteurs pour gérer les tokens
axiosClient.interceptors.request.use(config => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    
    // Si erreur 401 et pas déjà tenté de rafraîchir
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Tentative de rafraîchissement du token
        const { data } = await axiosClient.post('/auth/refresh-token');
        localStorage.setItem('accessToken', data.accessToken);
        
        // Réessaye la requête originale avec le nouveau token
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return axiosClient(originalRequest);
      } catch (refreshError) {
        // En cas d'échec du rafraîchissement, déconnecter l'utilisateur
        localStorage.removeItem('accessToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export const usersApi = {
  // Basic CRUD operations
  getAll: (params) => axiosClient.get("/users", { params }),
  getById: (id) => axiosClient.get(`/users/${id}`),
  create: (data) => axiosClient.post("/users", data),
  update: (id, data) => axiosClient.patch(`/users/${id}`, data),
  delete: (id) => axiosClient.delete(`/users/${id}`),
  
  // Specialized endpoints
  createLeader: (data) => axiosClient.post("/users/create-leader", data),
  getTeamHierarchy: () => axiosClient.get("/users/team-hierarchy", {
    timeout: 10000, // 10 secondes timeout
    headers: { 
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
}
  }),
  
  // Authentication/User management
  getProfile: () => axiosClient.get("/users/me"),
  updateProfile: (data) => axiosClient.put("/users/me", data),
  
  // Team management
  getTeamMembers: (teamId, params) => axiosClient.get(`/users/team/${teamId}`, { params }),
  addTeamMember: (teamId, userId) => axiosClient.post(`/users/team/${teamId}/add-member/${userId}`),
  removeTeamMember: (teamId, userId) => axiosClient.delete(`/users/team/${teamId}/remove-member/${userId}`),
  
  // User status
  activateUser: (userId) => axiosClient.post(`/users/${userId}/activate`),
  deactivateUser: (userId) => axiosClient.post(`/users/${userId}/deactivate`),
};