import React from 'react';
import { Mail, MapPin, Briefcase, Settings } from 'lucide-react';

const UserProfile = () => {
  const user = {
    name: "Alex Rivera",
    role: "Desarrollador Full Stack",
    location: "Lima, Perú",
    email: "alex.rivera@example.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150",
    stats: [
      { label: "Proyectos", value: "42" },
      { label: "Seguidores", value: "1.2k" },
      { label: "Siguiendo", value: "450" }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        
        {/* Banner / Header */}
        <div className="h-32 bg-gradient-to-r from-blue-500 to-indigo-600"></div>

        {/* Contenido Principal */}
        <div className="relative px-6 pb-6">
          
          {/* Avatar */}
          <div className="relative flex justify-between items-end -mt-12">
            <img 
              src={user.avatar} 
              alt="Profile" 
              className="w-32 h-32 rounded-2xl border-4 border-white object-cover shadow-md"
            />
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium">
              <Settings size={18} />
              Editar Perfil
            </button>
          </div>

          {/* Info del Usuario */}
          <div className="mt-6">
            <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-600 flex items-center gap-1 mt-1">
              <Briefcase size={16} /> {user.role}
            </p>
            
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin size={16} /> {user.location}
              </span>
              <span className="flex items-center gap-1">
                <Mail size={16} /> {user.email}
              </span>
            </div>
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-3 gap-4 border-y border-gray-100 my-8 py-6">
            {user.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Acerca de */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Biografía</h2>
            <p className="text-gray-600 leading-relaxed">
              Apasionado por crear experiencias digitales fluidas y escalables. Especializado en React, Node.js y arquitectura de sistemas en la nube. Siempre buscando optimizar procesos manuales mediante la automatización.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserProfile;