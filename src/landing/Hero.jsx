import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserCircle, LogOut, Zap, ChevronRight, MousePointer2, ShieldCheck, Cpu } from "lucide-react";
import { useAuth } from "../context/authContext";
import route from "../helpers/Routes";
import logo from "../assets/logo.png";

const Hero = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate(route.login);
    } catch (error) {
      console.error("Error al cerrar sesión", error);
    }
  };

  return (
    <div className="relative w-full bg-slate-50 text-slate-900 overflow-hidden font-sans">
      
      {/* --- NAVEGACIÓN --- */}
      <nav className={`fixed top-0 left-0 right-0 w-full z-[100] transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md py-3 border-slate-200 shadow-sm' 
          : 'bg-transparent py-5 border-transparent'
      }`}>
        <div className="max-w-[1920px] mx-auto px-4 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex-shrink-0 transition-transform hover:scale-105 active:scale-95">
              <img src={logo} className="w-[130px] lg:w-[160px] h-auto" alt="logo" />
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-8 mr-8">
               {['Inicio', 'Servicios', 'Tecnología', 'Contacto'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors">{item}</a>
               ))}
            </div>
            {user ? (
              <button onClick={handleLogout} className="flex items-center gap-2 px-5 py-2 rounded-full bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest shadow-sm">
                <LogOut className="w-4 h-4" /> Cerrar Sesión
              </button>
            ) : (
              <Link to={route.login} className="px-6 py-2.5 bg-blue-600 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-900 transition-all shadow-lg shadow-blue-200">
                Acceso Clientes
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* --- SECCIÓN HERO --- */}
      <main className="relative pt-10">
        <section className="min-h-screen flex flex-col items-center justify-center relative px-6">
          
          <div className="absolute inset-0 opacity-[0.3] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px]"></div>

          <div className="max-w-4xl mx-auto relative z-10 text-center">
            
            {/* Badge de confianza */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span className="text-[9px] font-black text-blue-700 uppercase tracking-[0.2em]">
                Ingeniería de Software & Automatización
              </span>
            </div>

            {/* Headline ajustado (más pequeño y legible) */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] uppercase italic text-slate-900 mb-6">
              Sistemas que <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                Aceleran tu Empresa
              </span>
            </h1>
            
            {/* Subheadline con enfoque comercial */}
            <p className="max-w-xl mx-auto text-slate-500 text-base md:text-lg font-medium leading-relaxed mb-10">
              Desarrollamos <span className="text-slate-900 font-bold">software a medida</span> que resuelve problemas operativos y automatiza procesos industriales con precisión absoluta.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                to={route.login}
                className="group px-8 py-4 bg-slate-900 text-white font-black uppercase text-[11px] tracking-[0.2em] rounded-xl transition-all duration-300 hover:bg-blue-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100 flex items-center gap-3 active:scale-95"
              >
                Iniciar Proyecto
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a 
                href="#servicios" 
                className="group px-8 py-4 bg-white text-slate-900 border border-slate-200 font-black uppercase text-[11px] tracking-[0.2em] rounded-xl transition-all duration-300 hover:border-blue-600 hover:text-blue-600 flex items-center gap-3"
              >
                Ver Soluciones
              </a>
            </div>

            {/* Trust Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-slate-200/60">
                <div className="flex items-center justify-center gap-3 text-slate-400">
                    <Cpu className="w-5 h-5" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Hardware IoT</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-slate-400">
                    <MousePointer2 className="w-5 h-5" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Código a Medida</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-slate-400">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Soporte 24/7</span>
                </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Hero;