import React, { useState, useEffect } from 'react';
import { User, Mail, IdCard, ShieldCheck, Save, Loader2, Lock, Eye, EyeOff } from 'lucide-react';
import { getRoles } from '../../services/roles.service';
import { createUser, updateUser } from '../../services/usuarios.service';
import { institucionesService } from '../../services/instituciones.service';

function UsuarioForm({ initialData, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rolesList, setRolesList] = useState([]);
  const [institucionesList, setInstitucionesList] = useState([]);
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    correo_electronico: '',
    ruc_institucion: '',
    id_rol: '',
    password: '',
    estado: 'Activo'
  });

  // =========================================
  // OBTENER ROLES
  // =========================================
  useEffect(() => {

    const fetchRoles = async () => {
      try {
        const roles = await getRoles();
        console.log('ROLES:', roles);
        setRolesList(roles);
        // SELECCIONAR PRIMER ROL
        if (!initialData && roles.length > 0) {
          setFormData(prev => ({
            ...prev,
            id_rol: String(roles[0].id_rol)
          }));
        }
      } catch (error) {
        console.error(
          'Error al cargar roles:',
          error
        );
      }
    };
    fetchRoles();
  }, [initialData]);

  // =========================================
  // OBTENER INSTITUCIONES
  // =========================================
  useEffect(() => {

    const fetchInstituciones = async () => {
      try {
        const instituciones =
          await institucionesService.getAll();
        console.log(
          'INSTITUCIONES:',
          instituciones
        );
        setInstitucionesList(instituciones);
      } catch (error) {

        console.error(
          'Error al cargar instituciones:',
          error
        );
      }
    };
    fetchInstituciones();
  }, []);

  // =========================================
  // CARGAR DATOS EN EDICIÓN
  // =========================================
  useEffect(() => {
    if (initialData) {
      setFormData({
        nombres: initialData.nombres || '',
        apellidos: initialData.apellidos || '',
        correo_electronico:
          initialData.correo_electronico || '',
        ruc_institucion:
          initialData.ruc_institucion || '',
        id_rol: String(initialData.id_rol || ''),
        password: '',
        estado: initialData.estado || 'Activo'
      });
    }
  }, [initialData]);

  // =========================================
  // HANDLE INPUT
  // =========================================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const dataToSend = {
        ...formData,
        id_rol: Number(formData.id_rol)
      };

      // SI ES EDICIÓN Y PASSWORD VACÍA
      if (
        initialData &&
        !dataToSend.password
      ) {

        delete dataToSend.password;

      }

      let response;

      // =====================================
      // ACTUALIZAR
      // =====================================
      if (initialData) {

        response = await updateUser(
          initialData.id_usuario,
          dataToSend
        );

      } else {

        // =====================================
        // CREAR
        // =====================================
        response = await createUser(
          dataToSend
        );

      }

      console.log(response);

      onSuccess();

    } catch (error) {

      console.error(error);

      alert(
        error.message ||
        'Error al guardar usuario'
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-1"
    >

      {/* NOMBRES */}
      <div className="space-y-1">

        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">

          <User
            size={16}
            className="text-blue-500"
          />

          Nombres

        </label>

        <input
          required
          name="nombres"
          type="text"
          value={formData.nombres}
          onChange={handleInputChange}
          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900"
        />

      </div>

      {/* APELLIDOS */}
      <div className="space-y-1">

        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">

          <User
            size={16}
            className="text-blue-500"
          />

          Apellidos

        </label>

        <input
          required
          name="apellidos"
          type="text"
          value={formData.apellidos}
          onChange={handleInputChange}
          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900"
        />

      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* INSTITUCIÓN */}
        <div className="space-y-1">

          <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">

            <IdCard
              size={16}
              className="text-blue-500"
            />

            Institución

          </label>

          <select
            required
            name="ruc_institucion"
            value={formData.ruc_institucion}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900"
          >

            <option value="">
              Seleccione una institución
            </option>

            {institucionesList.map((inst) => (

              <option
                key={inst.ruc}
                value={inst.ruc}
              >

                {inst.ruc} - {inst.razon_social}

              </option>

            ))}

          </select>

        </div>

        {/* ROL */}
        <div className="space-y-1">

          <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">

            <ShieldCheck
              size={16}
              className="text-blue-500"
            />

            Rol

          </label>

          <select
            required
            name="id_rol"
            value={formData.id_rol}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-900"
          >

            <option value="">
              Seleccione un rol
            </option>

            {rolesList.map((rol) => (

              <option
                key={rol.id_rol}
                value={String(rol.id_rol)}
              >
                {rol.nombre_rol}
              </option>

            ))}

          </select>

        </div>

      </div>

      {/* EMAIL */}
      <div className="space-y-1">

        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">

          <Mail
            size={16}
            className="text-blue-500"
          />

          Correo Electrónico

        </label>

        <input
          required
          name="correo_electronico"
          type="email"
          value={formData.correo_electronico}
          onChange={handleInputChange}
          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
        />

      </div>

      {/* PASSWORD */}
      <div className="space-y-1">

        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">

          <Lock
            size={16}
            className="text-blue-500"
          />

          {initialData
            ? 'Nueva Contraseña (Opcional)'
            : 'Contraseña'}

        </label>

        <div className="relative">

          <input
            name="password"
            type={
              showPassword
                ? 'text'
                : 'password'
            }
            required={!initialData}
            value={formData.password}
            onChange={handleInputChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
          >

            {showPassword
              ? <EyeOff size={18} />
              : <Eye size={18} />
            }

          </button>

        </div>

      </div>

      {/* ESTADO */}
      <div className="space-y-1">

        <label className="text-sm font-semibold text-slate-700">
          Estado
        </label>

        <select
          name="estado"
          value={formData.estado}
          onChange={handleInputChange}
          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
        >

          <option value="Activo">
            Activo
          </option>

          <option value="Inactivo">
            Inactivo
          </option>

        </select>

      </div>

      {/* BOTÓN */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-all disabled:bg-blue-400"
      >

        {loading
          ? (
            <Loader2
              className="animate-spin"
              size={20}
            />
          )
          : (
            <Save size={20} />
          )
        }

        {loading
          ? 'Procesando...'
          : initialData
            ? 'Actualizar Usuario'
            : 'Registrar Usuario'
        }

      </button>

    </form>

  );

}

export default UsuarioForm;