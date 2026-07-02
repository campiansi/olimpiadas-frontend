import React, { useEffect } from "react";

const ModalGlobal = ({ isOpen, title, children, onClose, size = "md" }) => {
  
  // Cerrar al presionar Escape
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape") onClose(); };
    if (isOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-sm",   // Confirmaciones rápidas
    md: "max-w-md",   // Usuarios / Roles
    lg: "max-w-2xl",  // Proveedores / Clientes
    xl: "max-w-4xl",  // Inventario / Productos
    full: "max-w-[95vw]" // Reportes grandes
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Capa de Fondo (Backdrop) */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Contenedor Principal */}
      <div 
        className={`${sizeClasses[size]} w-full bg-white rounded-2xl shadow-2xl flex flex-col relative z-10 animate-in zoom-in-95 duration-200 ease-out`}
      >
        {/* Header con estilo moderno */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50 rounded-t-2xl">
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body con scroll inteligente */}
        <div className="p-6 overflow-y-auto max-h-[85vh] scrollbar-thin scrollbar-thumb-slate-200">
          {children}
        </div>
      </div>
    </div>
  );
};

export default ModalGlobal;