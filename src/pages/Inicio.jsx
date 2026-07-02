import React from 'react';

import {
  Trophy,
  Users,
  Building2,
  ShieldCheck,
  CalendarDays,
  Medal,
  ArrowRight,
  Zap
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

function Inicio() {

  const navigate = useNavigate();

  // =========================================
  // DATOS USUARIO
  // =========================================
  const user = JSON.parse(
    localStorage.getItem('user')
  );

  const rol = localStorage.getItem('rol');

  // =========================================
  // ACCESOS SEGÚN ROL
  // =========================================
  const modules = [

    {
      label: 'Instituciones',
      icon: <Building2 className="w-5 h-5" />,
      path: '/instituciones',
      color: 'from-blue-600 to-cyan-500'
    },

    {
      label: 'Equipos',
      icon: <Users className="w-5 h-5" />,
      path: '/equipos',
      color: 'from-indigo-600 to-blue-500'
    },

    {
      label: 'Participantes',
      icon: <Medal className="w-5 h-5" />,
      path: '/participantes',
      color: 'from-cyan-500 to-sky-500'
    },

    {
      label: 'Eventos',
      icon: <CalendarDays className="w-5 h-5" />,
      path: '/eventos',
      color: 'from-blue-700 to-indigo-500'
    }

  ];

  return (

    <div className="min-h-screen bg-[#f8fafc] px-4 pt-24 pb-12 relative overflow-hidden">

      {/* FONDO */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[120px] opacity-40"></div>

      <div className="max-w-7xl mx-auto space-y-8">

        {/* ========================================= */}
        {/* BIENVENIDA */}
        {/* ========================================= */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] relative overflow-hidden">

          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6">

            <Zap className="w-4 h-4 text-blue-600 fill-blue-600" />

            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-600">
              Olimpiadas Perú 2026
            </span>

          </div>

          {/* CONTENIDO */}
          <div className="relative z-10">

            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">

              Bienvenido <br />

              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">

                {user?.nombres} {user?.apellidos}

              </span>

            </h1>

            <p className="mt-6 text-slate-500 text-base max-w-3xl leading-relaxed">

              Plataforma oficial de gestión de las Olimpiadas Perú.
              Administre instituciones, equipos, participantes,
              partidos y estadísticas deportivas en tiempo real.

            </p>

          </div>

          {/* DATOS USUARIO */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">

            {/* ROL */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">

              <div className="flex items-center gap-3 mb-2">

                <ShieldCheck className="w-5 h-5 text-blue-600" />

                <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Rol
                </span>

              </div>

              <p className="text-slate-900 font-bold">
                {rol}
              </p>

            </div>

            {/* EMAIL */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">

              <div className="flex items-center gap-3 mb-2">

                <Users className="w-5 h-5 text-cyan-600" />

                <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Correo
                </span>

              </div>

              <p className="text-slate-900 font-bold break-all">
                {user?.correo_electronico}
              </p>

            </div>

            {/* RUC */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">

              <div className="flex items-center gap-3 mb-2">

                <Building2 className="w-5 h-5 text-indigo-600" />

                <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Institución
                </span>

              </div>

              <p className="text-slate-900 font-bold">
                {user?.ruc_institucion || 'No asignado'}
              </p>

            </div>

          </div>

          {/* ICONO DECORATIVO */}
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-[0.03] hidden lg:block">

            <Trophy className="w-[400px] h-[400px]" />

          </div>

        </div>

        {/* ========================================= */}
        {/* MÓDULOS */}
        {/* ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {modules.map((item, index) => (

            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="group bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left relative overflow-hidden"
            >

              <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg mb-5 group-hover:scale-110 transition-transform`}>

                {item.icon}

              </div>

              <h3 className="text-slate-900 font-black uppercase tracking-wider text-sm">

                {item.label}

              </h3>

              <p className="text-slate-400 text-xs mt-2">

                Gestionar módulo

              </p>

              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">

                <ArrowRight className="w-4 h-4 text-blue-500" />

              </div>

            </button>

          ))}

        </div>

        {/* ========================================= */}
        {/* FOOTER */}
        {/* ========================================= */}
        <div className="bg-slate-900 rounded-2xl px-6 py-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>

            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">

              Sistema Operativo

            </span>

          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">

            Olimpiadas Perú © 2026

          </span>

        </div>

      </div>

    </div>

  );

}

export default Inicio;