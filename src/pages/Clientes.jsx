import React, { useState, useMemo } from 'react';
import { Search, UserPlus } from 'lucide-react';
import { useClientes } from '../hooks/useClientes';
import { useModal } from '../context/ModalContext';

// ARCHIVOS MODULARES
import ClienteTable from '../components/clientes/ClienteTable';
import ClienteForm from '../components/clientes/ClienteForm';
import Pagination from '../components/Pagination';

const Clientes = () => {
  // 1. Extraemos 'remove' del hook para poder eliminar
  const { clientes, loading, setFilter, filter, refresh, remove } = useClientes();
  const { openModal, closeModal } = useModal();
  
  const [paginaActual, setPaginaActual] = useState(1);
  const filasPorPagina = 10;

  // Lógica para Abrir Modal (Creación)
  const handleOpenModal = () => {
    openModal(
      "Registrar Nuevo Cliente",
      <ClienteForm 
        closeModal={closeModal} 
        onFinish={() => { refresh(); closeModal(); }} 
      />,
      "lg"
    );
  };

  // 2. Lógica para Abrir Modal (Edición)
  // Reutilizamos el mismo ClienteForm pero inyectando initialData
  const handleEdit = (cliente) => {
    openModal(
      "Editar Información del Cliente",
      <ClienteForm 
        initialData={cliente} 
        closeModal={closeModal} 
        onFinish={() => { refresh(); closeModal(); }} 
      />,
      "lg"
    );
  };

  const dataPaginada = useMemo(() => {
    return clientes.slice((paginaActual - 1) * filasPorPagina, paginaActual * filasPorPagina);
  }, [clientes, paginaActual]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Cabecera */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Clientes</h1>
            <p className="text-sm text-gray-500">Administra la base de datos de tus clientes y sus datos fiscales.</p>
          </div>
          <button 
            onClick={handleOpenModal} 
            className="w-full md:w-auto bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
          >
            <UserPlus size={20} /> Nuevo Cliente
          </button>
        </div>

        {/* Buscador */}
        <div className="relative max-w-md group">
          <Search className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={20} />
          <input 
            type="text"
            value={filter}
            onChange={(e) => { setFilter(e.target.value); setPaginaActual(1); }} 
            placeholder="Buscar por nombre o RUC..." 
            className="w-full pl-12 pr-4 py-3.5 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        {/* Tabla Modular con Acciones Conectadas */}
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
          <ClienteTable 
            data={dataPaginada} 
            isLoading={loading} 
            onEdit={handleEdit}   // <--- Pasamos la función de edición
            onDelete={remove}     // <--- Pasamos la función de eliminación
          />
        </div>

        {/* Paginación */}
        {!loading && clientes.length > 0 && (
          <Pagination 
            paginaActual={paginaActual} 
            totalPaginas={Math.ceil(clientes.length / filasPorPagina)} 
            cambiarPagina={setPaginaActual} 
          />
        )}
      </div>
    </div>
  );
};

export default Clientes;