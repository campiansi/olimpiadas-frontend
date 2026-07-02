import React, { useState, useEffect, useCallback } from 'react';
import {
  Pencil,
  Trash2,
  Search,
  UserPlus,
  Shield,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

import { useModal } from '../context/ModalContext';
import UsuarioForm from '../components/forms/UsuarioForm';

// SERVICES
import {
  getUsers,
  deleteUser,
} from '../services/usuarios.service';

// =============================
// ROLES DEL SISTEMA
// =============================
export const UserRole = {
  adminOlimpiadas: 'ADMIN_OLIMPIADAS',
  representanteInstitucion: 'REPRESENTANTE_INSTITUCION',
  mesaControl: 'MESA_CONTROL',
};

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');

  // FILTROS
  const [filtroRol, setFiltroRol] = useState('todos');
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const { openModal, closeModal } = useModal();

  // =============================
  // OBTENER USUARIOS
  // =============================
  const fetchUsuarios = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getUsers();

      // ✅ EL BACKEND DEVUELVE LOS USUARIOS EN message
      setUsuarios(
        Array.isArray(response.message)
          ? response.message
          : []
      );

    } catch (error) {
      console.error('Error cargando usuarios:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsuarios();
  }, [fetchUsuarios]);

  // =============================
  // NUEVO USUARIO
  // =============================
const handleNuevoUsuario = () => {
    openModal({
      title: 'Registrar Usuario',
      content: (
        <UsuarioForm
          onSuccess={() => {
            fetchUsuarios();
            closeModal();
          }}
        />
      ),
      size: 'md'
    });
  };
  // =============================
  // EDITAR USUARIO
  // =============================
const handleEditarUsuario = (user) => {
    openModal({
      title: 'Editar Usuario',
      content: (
        <UsuarioForm
          initialData={user}
          onSuccess={() => {
            fetchUsuarios();
            closeModal();
          }}
        />
      ),
      size: 'md'
    });
  };

  // =============================
  // ELIMINAR USUARIO
  // =============================
  const handleEliminar = async (id) => {
    const confirmar = window.confirm(
      '¿Deseas eliminar este usuario?'
    );

    if (!confirmar) return;

    try {
      await deleteUser(id);
      fetchUsuarios();
    } catch (error) {
      console.error('Error eliminando usuario:', error);
    }
  };

  // =============================
  // FILTRAR USUARIOS
  // =============================
  const usuariosFiltrados = usuarios.filter((user) => {
    const nombreCompleto =
      `${user.nombres || ''} ${user.apellidos || ''}`;

    const matchBusqueda =
      busqueda === '' ||
      nombreCompleto
        .toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      user.correo_electronico
        ?.toLowerCase()
        .includes(busqueda.toLowerCase()) ||
      user.ruc_institucion
        ?.toLowerCase()
        .includes(busqueda.toLowerCase());

    const matchRol =
      filtroRol === 'todos' ||
      user.rol === filtroRol;

    const matchEstado =
      filtroEstado === 'todos' ||
      user.estado?.toLowerCase() === filtroEstado.toLowerCase();

    return matchBusqueda && matchRol && matchEstado;
  });

  return (
    <div className="p-2 md:p-4 bg-[#f8fafc] min-h-screen lg:pt-8">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-5 h-5 text-blue-600" />

            <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
              Control de Accesos
            </h1>
          </div>

          <p className="text-sm text-slate-500 font-medium tracking-wide">
            Sistema Olimpiadas Perú
          </p>
        </div>

        <button
          onClick={handleNuevoUsuario}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:shadow-lg hover:shadow-blue-500/30 text-white px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95"
        >
          <UserPlus size={18} />
          <span>Añadir Usuario</span>
        </button>
      </div>

      {/* FILTROS */}
      <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row gap-4 items-center">

        {/* BUSCADOR */}
        <div className="relative flex-1 w-full">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />

          <input
            type="text"
            placeholder="Buscar por nombre o correo..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-transparent rounded-2xl focus:ring-2 focus:ring-blue-600/20 outline-none text-sm font-bold text-slate-950 placeholder:text-slate-400 placeholder:font-normal transition-all"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        {/* SELECTORES */}
        <div className="flex gap-2 w-full md:w-auto">

          {/* ROL */}
          <select
            value={filtroRol}
            onChange={(e) => setFiltroRol(e.target.value)}
            className="flex-1 md:w-56 px-4 py-3 bg-slate-50 border border-transparent rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-950 outline-none cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <option value="todos">
              TODOS LOS ROLES
            </option>

            {Object.values(UserRole).map((rol) => (
              <option
                key={rol}
                value={rol}
              >
                {rol}
              </option>
            ))}
          </select>

          {/* ESTADO */}
          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="flex-1 md:w-40 px-4 py-3 bg-slate-50 border border-transparent rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-950 outline-none cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <option value="todos">
              ESTADOS
            </option>

            <option value="activo">
              ACTIVO
            </option>

            <option value="inactivo">
              INACTIVO
            </option>
          </select>
        </div>
      </div>

      {/* TABLA */}
      <div className="bg-white shadow-xl shadow-slate-200/50 border border-slate-100 rounded-[2rem] overflow-hidden">
        <div className="overflow-x-auto">

          <table className="min-w-full">

            {/* HEADER TABLA */}
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-black tracking-[0.2em] border-b border-slate-100">

                <th className="px-8 py-5 text-left">
                  Usuario
                </th>

                <th className="px-8 py-5 text-center">
                  Rol
                </th>

                <th className="px-8 py-5 text-center">
                  Estado
                </th>

                <th className="px-8 py-5 text-right">
                  Acciones
                </th>

              </tr>
            </thead>

            {/* BODY TABLA */}
            <tbody className="divide-y divide-slate-50">

              {loading ? (

                <tr>
                  <td
                    colSpan="4"
                    className="text-center py-20"
                  >
                    <div className="flex flex-col items-center gap-2">

                      <div className="w-8 h-8 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>

                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Cargando Usuarios...
                      </span>

                    </div>
                  </td>
                </tr>

              ) : usuariosFiltrados.length > 0 ? (

                usuariosFiltrados.map((user) => (

                  <tr
                    key={user.id_usuario}
                    className="hover:bg-blue-50/30 transition-colors group"
                  >

                    {/* USUARIO */}
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-blue-600 font-black group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">

                          {user.nombres?.charAt(0)}

                        </div>

                        <div>

                          <div className="font-bold text-slate-900 text-sm">
                            {user.nombres} {user.apellidos}
                          </div>

                          <div className="text-[11px] text-slate-500 font-mono tracking-tighter">
                            {user.correo_electronico}
                          </div>

                        </div>
                      </div>
                    </td>

                    {/* ROL */}
                    <td className="px-8 py-5 text-center">

                      <span className="text-[9px] font-black uppercase tracking-[0.15em] py-1.5 px-3 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">

                        {user.rol}

                      </span>

                    </td>

                    {/* ESTADO */}
                    <td className="px-8 py-5 text-center">

                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          user.estado?.toLowerCase() === 'activo'
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            : 'bg-rose-50 text-rose-600 border border-rose-100'
                        }`}
                      >

                        {user.estado?.toLowerCase() === 'activo'
                          ? <CheckCircle2 size={12} />
                          : <XCircle size={12} />
                        }

                        {user.estado}

                      </div>

                    </td>

                    {/* ACCIONES */}
                    <td className="px-8 py-5 text-right">

                      <div className="flex justify-end gap-2">

                        <button
                          onClick={() => handleEditarUsuario(user)}
                          className="p-2.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all shadow-sm active:scale-90"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleEliminar(user.id_usuario)}
                          className="p-2.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all shadow-sm active:scale-90"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan="4"
                    className="px-8 py-20 text-center text-slate-400 font-bold uppercase text-xs tracking-widest"
                  >
                    No se encontraron usuarios registrados
                  </td>
                </tr>

              )}

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Usuarios;