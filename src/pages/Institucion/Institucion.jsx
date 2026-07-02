import { useState, useEffect } from 'react';
import { institucionesService } from '../../services/instituciones.service';
import InstitucionForm from './InstitucionForm';
import { useModal } from '../../context/ModalContext';

const Institucion = () => {
  const [lista, setLista] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const { openModal, closeModal } = useModal();

  useEffect(() => { cargarLista(); }, []);

  const cargarLista = async () => {
    const data = await institucionesService.getAll();
    setLista(data);
  };

  const handleOpenForm = () => {
    openModal({
      title: "Registrar Nueva Institución",
      content: (
        <InstitucionForm 
          onSuccess={() => { cargarLista(); closeModal(); }} 
          onClose={closeModal} 
        />
      )
    });
  };

  const listaFiltrada = lista.filter(i => 
    i.ruc.includes(busqueda) || i.razon_social.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Gestión de Instituciones
        </h2>
        <button 
          onClick={handleOpenForm} 
          className="bg-black text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg"
        >
          + Añadir Institución
        </button>
      </div>

      {/* Buscador */}
      <div className="mb-6">
        <input 
          type="text" 
          placeholder="Buscar por RUC o Razón Social..."
          className="w-full p-4 border border-gray-200 rounded-xl shadow-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-black outline-none transition-all"
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* Tabla */}
      <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-gray-900 uppercase text-xs font-bold tracking-wider">
              <th className="px-6 py-4">RUC</th>
              <th className="px-6 py-4">Razón Social</th>
              <th className="px-6 py-4">Representante</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {listaFiltrada.map(i => (
              <tr key={i.ruc} className="hover:bg-gray-50 transition-colors text-gray-900">
                <td className="px-6 py-4 font-medium">{i.ruc}</td>
                <td className="px-6 py-4">{i.razon_social}</td>
                <td className="px-6 py-4 text-gray-600">{i.representante}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Institucion;