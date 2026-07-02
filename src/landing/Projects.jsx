import React from 'react';

const projects = [
  {
    title: "SCTI - Centro de Control & Telemetría",
    client: "Sector Industrial",
    desc: "Monitoreo en tiempo real de variables críticas con visualización de datos en dashboard personalizado y alertas preventivas.",
    tech: ["WebSockets", "Node.js", "React"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000", // Imagen de dashboard/datos
    icon: "📡"
  },
  {
    title: "Arranque Remoto de PLC",
    client: "Gestión de Maquinaria",
    desc: "Implementación de protocolos de comunicación para el encendido y apagado remoto seguro de controladores lógicos programables.",
    tech: ["Modbus RTU", "RS485", "IoT Gateway"],
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=1000", // Imagen de PLC/Cables
    icon: "⚡"
  }
];

const Projects = () => {
  return (
    <section id="proyectos" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-blue-600 font-mono text-sm font-bold uppercase tracking-widest">// Portafolio Técnico</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-2">Proyectos Ejecutados</h2>
          </div>
          <p className="text-slate-500 max-w-md">
            Soluciones de ingeniería donde el hardware y el software convergen para el control total.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((p, i) => (
            <div key={i} className="group bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 flex flex-col md:flex-row transition-all hover:shadow-blue-500/10 hover:border-blue-500/30">
              
              {/* Imagen del Proyecto */}
              <div className="md:w-2/5 relative overflow-hidden">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent md:hidden"></div>
                <div className="absolute bottom-4 left-4 md:hidden">
                  <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">{p.icon} IoT Project</span>
                </div>
              </div>

              {/* Detalles del Proyecto */}
              <div className="p-8 md:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="hidden md:flex items-center gap-2 mb-4">
                    <span className="p-2 bg-blue-50 text-blue-600 rounded-lg text-lg">{p.icon}</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{p.client}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{p.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {p.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] font-mono bg-slate-100 text-slate-500 px-2 py-1 rounded border border-slate-200">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;