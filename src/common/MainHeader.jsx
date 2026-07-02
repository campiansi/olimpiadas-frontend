import React, { useState } from "react";
import { Menu, User, Settings, LogOut, Zap, MoreVertical, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import route from "../helpers/Routes";

const MainHeader = ({ toggleSidebar }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate(route.login, { replace: true });
    } catch (error) {
      console.error("Error al cerrar sesión:", error.message);
    }
  };

  const menuItems = [
    { label: "Perfil", icon: <User className="w-4 h-4" />, action: () => navigate("/perfil") },
    { label: "Configuración", icon: <Settings className="w-4 h-4" />, action: () => navigate("/configuracion") },
  ];

  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-white border-b border-slate-100 z-50 px-4 lg:px-8 shadow-sm">
      <div className="flex items-center justify-between h-full max-w-[1920px] mx-auto">

        {/* --- IZQUIERDA: Hamburguesa (flex-1 para centrar el medio) --- */}
        <div className="flex-1 flex lg:flex-none">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-slate-50 rounded-xl transition-all text-slate-600 active:scale-95"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* --- CENTRO: Branding Centrado en Móvil --- */}
        <div className="flex-shrink-0 flex items-center justify-center lg:justify-start lg:flex-1 lg:ml-6">
          <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => navigate("/")}>
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 p-1.5 rounded-lg shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-lg lg:text-xl font-black text-slate-900 tracking-tighter uppercase">
              OLIMPIADAS<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">PERU</span>
            </span>
          </div>
        </div>

        {/* --- DERECHA: Escritorio --- */}
        <div className="hidden lg:flex items-center space-x-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className="flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-slate-50 text-slate-600 hover:text-blue-600 transition-all group"
            >
              <div className="p-1.5 rounded-lg bg-slate-100 group-hover:bg-blue-50 transition-colors">
                {item.icon}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 group"
          >
            <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">Salir</span>
          </button>
        </div>

        {/* --- DERECHA: Móvil (Tres puntitos) --- */}
        <div className="flex-1 lg:hidden flex justify-end relative">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className={`p-2 rounded-xl transition-all ${showMobileMenu ? 'bg-blue-50 text-blue-600' : 'text-slate-600'}`}
          >
            {showMobileMenu ? <X className="w-6 h-6" /> : <MoreVertical className="w-6 h-6" />}
          </button>

          {/* Dropdown Móvil */}
          {showMobileMenu && (
            <div className="absolute top-14 right-0 w-56 bg-white border border-slate-100 rounded-2xl shadow-2xl py-2 animate-in fade-in zoom-in-95 duration-200">
              <div className="px-4 py-2 mb-2 border-b border-slate-50">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Opciones de Sistema</p>
              </div>
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => { item.action(); setShowMobileMenu(false); }}
                  className="w-full flex items-center space-x-3 px-4 py-3 text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <div className="text-blue-600 bg-blue-50 p-1.5 rounded-lg">{item.icon}</div>
                  <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
                </button>
              ))}
              <div className="h-px bg-slate-100 my-2 mx-4"></div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 transition-colors"
              >
                <div className="bg-red-50 p-1.5 rounded-lg"><LogOut className="w-4 h-4" /></div>
                <span className="text-xs font-black uppercase tracking-widest">Cerrar Sesión</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default MainHeader;