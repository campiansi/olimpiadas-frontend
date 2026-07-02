import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, UserCog, Shield, HelpCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext"; 
import route from "../helpers/Routes";

const menuData = [
  {
    title: "Panel Principal",
    key: "panel",
    // Asegúrate de usar los valores reales de tu objeto UserRole aquí
    roles: ["ADMIN_OLIMPIADAS"], 
    items: [
      { label: "Dashboard", to: route.panelcontrol, icon: <LayoutDashboard size={18} /> },
      { label: "Usuarios y Roles", to: route.usuarios, icon: <UserCog size={18} /> },
    ],
  },
  {
    title: "Campeonato",
    key: "Campeonato",
    roles: ["ADMIN_OLIMPIADAS", "REPRESENTANTE_INSTITUCION", "MESA_CONTROL"],
    items: [
      { label: "Instituciones", to: "/instituciones", icon: <Shield size={18} /> },
    ],
  },
  {
    title: "Configuración",
    key: "configuracion",
    items: [
      { label: "Seguridad", to: "/configuracion/seguridad", icon: <Shield size={18} /> },
      { label: "Soporte", to: "/configuracion/soporte", icon: <HelpCircle size={18} /> },
    ],
  },
];

// Eliminamos el tipado de TypeScript en los argumentos de la función
const MainNav = ({ isOpen, sidebarRef }) => {
  const { user } = useAuth(); 
  const [openMenus, setOpenMenus] = useState({});
  
  const filteredMenu = menuData.filter((section) => {
    if (!section.roles) return true; 
    return user && section.roles.includes(user.rol);
  });

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside
      ref={sidebarRef}
      className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg z-40 lg:static border-r border-gray-100 transition-transform ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      <div className="h-full p-4 flex flex-col">
        <nav className="flex-1 overflow-y-auto space-y-4">
          {filteredMenu.map((section) => (
            <div key={section.key}>
              <button
                className="w-full flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest py-2"
                onClick={() => toggleMenu(section.key)}
              >
                {section.title}
                <span>{openMenus[section.key] ? "▲" : "▼"}</span>
              </button>

              {openMenus[section.key] && ( 
                <ul className="space-y-1">
                  {section.items.map((item, index) => (
                    <li key={index}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold ${
                            isActive ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-blue-50"
                          }`
                        }
                      >
                        {item.icon}
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default MainNav;