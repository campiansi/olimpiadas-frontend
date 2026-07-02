import { useState } from 'react';
import { cotizacionService } from '../services/cotizacionService';
import Swal from 'sweetalert2'; // Opcional para alertas

export const useCotizaciones = () => {
    const [loading, setLoading] = useState(false);
    const [cotizaciones, setCotizaciones] = useState([]);

    // Obtener listado
    const getCotizaciones = async () => {
        setLoading(true);
        try {
            const res = await cotizacionService.getAll();
            setCotizaciones(res.data.data || []);
        } catch (error) {
            console.error("Error al cargar cotizaciones", error);
        } finally {
            setLoading(false);
        }
    };

    // Crear nueva cotización
    const guardarCotizacion = async (cotizacionData) => {
        setLoading(true);
        try {
            await cotizacionService.create(cotizacionData);
            Swal.fire('Éxito', 'Cotización generada correctamente', 'success');
            return true;
        } catch (error) {
            Swal.fire('Error', error.response?.data?.message || 'Error al guardar', 'error');
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Cambiar estado (Aprobar/Rechazar)
    const cambiarEstado = async (id, nuevoEstado) => {
        try {
            await cotizacionService.updateEstado(id, nuevoEstado);
            await getCotizaciones(); // Recargar lista
            return true;
        } catch (error) {
            console.error("Error al actualizar estado", error);
            return false;
        }
    };

    return {
        cotizaciones,
        loading,
        getCotizaciones,
        guardarCotizacion,
        cambiarEstado
    };
};