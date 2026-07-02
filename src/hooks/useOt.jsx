import { useState } from 'react';
import { otService } from '../services/otService'; // Importación nombrada

export const useOt = () => {
  const [loading, setLoading] = useState(false);
  const [ordenes, setOrdenes] = useState([]);

  const getOrdenes = async () => {
    setLoading(true);
    try {
      const res = await otService.getAll();
      
      // Manejo flexible de la respuesta (por si viene de successResponse)
      const dataFinal = res.data?.data ? res.data.data : (res.data || res);
      
      setOrdenes(Array.isArray(dataFinal) ? dataFinal : []);
    } catch (error) {
      console.error("Error al traer OTs:", error);
      setOrdenes([]);
    } finally {
      setLoading(false);
    }
  };

  const completarServicio = async (id, datos) => {
    setLoading(true);
    try {
      await otService.finalizar(id, datos);
      return true;
    } catch (error) {
      console.error("Error al finalizar servicio:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { ordenes, loading, getOrdenes, completarServicio };
};