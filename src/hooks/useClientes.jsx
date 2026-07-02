import { useState, useCallback, useMemo, useEffect } from 'react';
import { clienteService } from '../services/clienteService';

export const useClientes = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('');

  // 1. LEER (READ)
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const result = await clienteService.getAll();
      setData(Array.isArray(result) ? result : []);
    } catch (error) {
      console.error("Error al cargar clientes:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // 2. ELIMINAR (DELETE)
  const remove = useCallback(async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este cliente?")) return;
    
    setLoading(true);
    try {
      const response = await clienteService.delete(id);
      if (response) {
        // Actualizamos el estado local inmediatamente para mejor UX
        setData(prev => prev.filter(cliente => cliente.id !== id));
        return { success: true };
      }
    } catch (error) {
      alert("No se pudo eliminar el cliente.");
      return { success: false, error };
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. ACTUALIZAR (UPDATE)
  const update = useCallback(async (id, updateData) => {
    setLoading(true);
    try {
      const response = await clienteService.update(id, updateData);
      await refresh(); // Recargamos la lista para asegurar consistencia
      return response;
    } catch (error) {
      console.error("Error al actualizar:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [refresh]);

  // Lógica de filtrado
  const filteredClientes = useMemo(() => {
    if (!filter) return data;
    const term = filter.toLowerCase();
    return data.filter(c => 
      c.nombre_razon_social?.toLowerCase().includes(term) ||
      c.numero_documento?.includes(term)
    );
  }, [data, filter]);

  return { 
    clientes: filteredClientes, 
    loading, 
    refresh, 
    filter, 
    setFilter,
    remove, // Nueva función expuesta
    update  // Nueva función expuesta
  };
};