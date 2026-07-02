import React from 'react';

const About = () => {
  return (
    <section id="nosotros" className="py-24 bg-white relative overflow-hidden">
      {/* Círculos decorativos sutiles en el fondo */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* LADO IZQUIERDO: Visual con Badge de Tecnología */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000" 
                alt="Tecnología e Innovación" 
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Tarjeta Flotante de IOT */}
            <div className="absolute -bottom-6 -right-6 bg-[#0f172a] p-6 rounded-xl shadow-xl border border-blue-500/30 hidden md:block animate-float">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600/20 rounded-lg">
                  <span className="text-2xl">📡</span>
                </div>
                <div>
                  <p className="text-blue-400 font-mono text-xs uppercase">Estado</p>
                  <p className="text-white font-bold">IoT Ready</p>
                </div>
              </div>
            </div>
          </div>

          {/* LADO DERECHO: Texto y Estadísticas */}
          <div className="lg:w-1/2">
            <span className="text-blue-600 font-mono font-bold uppercase tracking-widest text-sm">
              // Ingeniería de Vanguardia
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 mb-6 leading-tight">
              Transformamos la Industria con <span className="text-blue-600">Sistemas Inteligentes</span>
            </h2>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              En <span className="font-bold text-slate-800">Campian Technology</span>, no solo creamos software; diseñamos ecosistemas digitales. Integramos dispositivos físicos mediante **IoT** y desarrollamos aplicaciones web **100% responsivas** que permiten gestionar tu empresa desde cualquier lugar del mundo.
            </p>

            {/* Grid de Habilidades Detalladas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-3">
                <div className="text-blue-500 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Gestión de Proyectos</h4>
                  <p className="text-sm text-slate-500">Metodologías ágiles para entregas precisas.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-blue-500 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Sistemas Responsivos</h4>
                  <p className="text-sm text-slate-500">Diseño adaptable a móviles, tablets y PC.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-blue-500 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Innovación IoT</h4>
                  <p className="text-sm text-slate-500">Captura de datos masivos en tiempo real.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-blue-500 mt-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Buenas Prácticas</h4>
                  <p className="text-sm text-slate-500">Código limpio y arquitectura escalable.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-blue-600">
              <p className="text-slate-700 font-medium italic">
                "Nuestra misión es eliminar la entrada manual de datos y automatizar cada proceso crítico de tu negocio."
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;