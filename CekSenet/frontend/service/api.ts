import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ⚠️ Kendi IP adresinle değiştir (ipconfig ile öğren)
const API_URL = "http://192.168.x.x:8000";

const api = axios.create({ baseURL: API_URL });

// Her isteğe token ekle
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth servisleri
export const authService = {
  register: (username: string, email: string, password: string) =>
    api.post(`/auth/register?username=${username}&email=${email}&password=${password}`),
  login: (username: string, password: string) =>
    api.post(`/auth/login?username=${username}&password=${password}`),
};

// Çek servisleri
export const cekService = {
  getAll: () => api.get("/cekler/"),
  getOne: (id: number) => api.get(`/cekler/${id}`),
  create: (data: any) => api.post("/cekler/", data),
  update: (id: number, data: any) => api.put(`/cekler/${id}`, data),
  delete: (id: number) => api.delete(`/cekler/${id}`),
};

// Senet servisleri
export const senetService = {
  getAll: () => api.get("/senetler/"),
  getOne: (id: number) => api.get(`/senetler/${id}`),
  create: (data: any) => api.post("/senetler/", data),
  update: (id: number, data: any) => api.put(`/senetler/${id}`, data),
  delete: (id: number) => api.delete(`/senetler/${id}`),
};

export default api;
