import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("citypulse_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const CATEGORIES = [
  "Pothole",
  "Broken Streetlight",
  "Garbage",
  "Water Leakage",
  "Traffic Issue",
  "Road Damage",
  "Fallen Tree",
  "Other",
];

export const CATEGORY_ICONS = {
  Pothole: "🕳️",
  "Broken Streetlight": "💡",
  Garbage: "🗑️",
  "Water Leakage": "🚰",
  "Traffic Issue": "🚦",
  "Road Damage": "🛣️",
  "Fallen Tree": "🌳",
  Other: "⚠️",
};

// Auth
export const authApi = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  me: () => api.get("/auth/me"),
};

// Reports
export const reportsApi = {
  create: (data) => api.post("/reports", data),
  list: (mine) => api.get("/reports", { params: mine ? { mine: "true" } : {} }),
  getById: (id) => api.get(`/reports/${id}`),
  remove: (id) => api.delete(`/reports/${id}`),
};

// Incidents
export const incidentsApi = {
  list: (params) => api.get("/incidents", { params }),
  getById: (id) => api.get(`/incidents/${id}`),
  support: (id) => api.post(`/incidents/${id}/support`),
  updateStatus: (id, data) => api.patch(`/incidents/${id}/status`, data),
};

// Admin
export const adminApi = {
  dashboard: () => api.get("/admin/dashboard"),
  hotspots: () => api.get("/admin/hotspots"),
  duplicates: () => api.get("/admin/duplicates"),
  recurring: () => api.get("/admin/recurring"),
  analytics: () => api.get("/admin/analytics"),
  merge: (keepId, mergeId) => api.post("/admin/merge", { keepId, mergeId }),
};

// Notifications
export const notificationsApi = {
  list: () => api.get("/notifications"),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
};

export default api;
