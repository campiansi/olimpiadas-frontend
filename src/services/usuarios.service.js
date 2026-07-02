// src/services/userService.js

import axios from "axios";

// URL BASE DE TU API
import { ApiWebURL } from "../utils/Index";

const API_URL = `${ApiWebURL}/usuarios`;

// Instancia de Axios
const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor para enviar token automáticamente
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// =============================
// SERVICIOS DE USUARIOS
// =============================

// Obtener todos los usuarios
export const getUsers = async () => {
    try {
        const response = await api.get("/");
        return response.data;
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        throw error.response?.data || error.message;
    }
};

// Obtener usuario por ID
export const getUserById = async (id) => {
    try {
        const response = await api.get(`/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error al obtener usuario:", error);
        throw error.response?.data || error.message;
    }
};

// Crear usuario
export const createUser = async (userData) => {
    try {
        const response = await api.post("/", userData);
        return response.data;
    } catch (error) {
        console.error("Error al crear usuario:", error);
        throw error.response?.data || error.message;
    }
};

// Actualizar usuario
export const updateUser = async (id, userData) => {
    try {
        const response = await api.put(`/${id}`, userData);
        return response.data;
    } catch (error) {
        console.error("Error al actualizar usuario:", error);
        throw error.response?.data || error.message;
    }
};

// Eliminar usuario
export const deleteUser = async (id) => {
    try {
        const response = await api.delete(`/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error al eliminar usuario:", error);
        throw error.response?.data || error.message;
    }
};

// Login usuario
export const loginUser = async (credentials) => {
    try {
        const response = await axios.post(
            `${ApiWebURL}/auth/login`,
            credentials
        );

        // Guardar token
        if (response.data.token) {
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
        }

        return response.data;
    } catch (error) {
        console.error("Error en login:", error);
        throw error.response?.data || error.message;
    }
};

// Logout
export const logoutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

// Obtener usuario logueado
export const getCurrentUser = () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
};

// Verificar si está autenticado
export const isAuthenticated = () => {
    return !!localStorage.getItem("token");
};

export default api;
