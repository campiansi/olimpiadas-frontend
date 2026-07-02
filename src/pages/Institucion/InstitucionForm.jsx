import { useState } from 'react';
import { institucionesService } from '../../services/instituciones.service';

const InstitucionForm = ({ onSuccess, onClose }) => {
  const [formData, setFormData] = useState({
    ruc: '',
    razon_social: '',
    representante: '',
    numero_contacto: '',
    direccion: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Autocompletado al llegar a 11 dígitos
    if (name === 'ruc' && value.length === 11) {
      setLoading(true);
      try {
        const data = await institucionesService.getByRuc(value);
        if (data) setFormData(prev => ({ ...prev, ...data }));
      } catch (error) {
        console.error("Error al obtener datos:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await institucionesService.create(formData);
      onSuccess(); // Refresca la lista en el componente padre
    } catch (error) {
      alert('Error al guardar la institución');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-gray-900">
      <div>
        <label className="block text-sm font-bold mb-1">RUC</label>
        <input 
          name="ruc"
          value={formData.ruc}
          onChange={handleChange}
          maxLength="11"
          className="w-full p-3 border border-gray-300 rounded-lg focus:border-black outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-bold mb-1">Razón Social</label>
        <input 
          name="razon_social"
          value={formData.razon_social}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:border-black outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold mb-1">Representante</label>
          <input name="representante" value={formData.representante} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-bold mb-1">Contacto</label>
          <input name="numero_contacto" value={formData.numero_contacto} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold mb-1">Dirección</label>
        <input name="direccion" value={formData.direccion} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">Cancelar</button>
        <button type="submit" disabled={loading} className="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800">
          {loading ? 'Consultando...' : 'Guardar'}
        </button>
      </div>
    </form>
  );
};

export default InstitucionForm;