import axios from 'axios';
import { ApiWebURL } from "../utils/Index";

// ========================================
// BASE URL
// ========================================
const BASE_URL = `${ApiWebURL}/instituciones`;

// ========================================
// AUTH HEADERS
// ========================================
const getAuthHeaders = () => {

  const token = localStorage.getItem('token');

  return {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  };

};

// ========================================
// SERVICE
// ========================================
export const institucionesService = {

  // ======================================
  // OBTENER TODAS LAS INSTITUCIONES
  // ======================================
  getAll: async () => {

    try {

      const res = await axios.get(
        BASE_URL,
        getAuthHeaders()
      );

      console.log(
        'INSTITUCIONES RESPONSE:',
        res.data
      );

      // SI EL BACKEND DEVUELVE:
      // { success, message: [], data }

      return Array.isArray(res.data.message)
        ? res.data.message
        : [];

    } catch (error) {

      console.error(
        'Error obteniendo instituciones:',
        error
      );

      throw new Error(
        error.response?.data?.message ||
        'Error obteniendo instituciones'
      );

    }

  },

  // ======================================
  // OBTENER POR RUC
  // ======================================
  getByRuc: async (ruc) => {

    try {

      const res = await axios.get(
        `${BASE_URL}/${ruc}`,
        getAuthHeaders()
      );

      console.log(
        'INSTITUCION RESPONSE:',
        res.data
      );

      // SI DEVUELVE ARRAY
      if (Array.isArray(res.data.message)) {

        return res.data.message[0];

      }

      // SI DEVUELVE OBJETO
      return res.data.message;

    } catch (error) {

      console.error(
        'Error obteniendo institución:',
        error
      );

      throw new Error(
        error.response?.data?.message ||
        'Error obteniendo institución'
      );

    }

  },

  // ======================================
  // CREAR
  // ======================================
  create: async (data) => {

    try {

      const res = await axios.post(
        BASE_URL,
        data,
        getAuthHeaders()
      );

      return res.data;

    } catch (error) {

      console.error(
        'Error creando institución:',
        error
      );

      throw new Error(
        error.response?.data?.message ||
        'Error creando institución'
      );

    }

  },

  // ======================================
  // ACTUALIZAR
  // ======================================
  update: async (ruc, data) => {

    try {

      const res = await axios.put(
        `${BASE_URL}/${ruc}`,
        data,
        getAuthHeaders()
      );

      return res.data;

    } catch (error) {

      console.error(
        'Error actualizando institución:',
        error
      );

      throw new Error(
        error.response?.data?.message ||
        'Error actualizando institución'
      );

    }

  },

  // ======================================
  // ELIMINAR
  // ======================================
  remove: async (ruc) => {

    try {

      const res = await axios.delete(
        `${BASE_URL}/${ruc}`,
        getAuthHeaders()
      );

      return res.data;

    } catch (error) {

      console.error(
        'Error eliminando institución:',
        error
      );

      throw new Error(
        error.response?.data?.message ||
        'Error eliminando institución'
      );

    }

  }

};