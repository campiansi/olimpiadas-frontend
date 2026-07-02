import React from 'react';
import { 
  Settings2, 
  Layers, 
  Workflow, 
  MonitorCheck, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    title: "Sistemas a Medida",
    desc: "Desarrollamos software desde cero diseñado para resolver los problemas críticos de tu empresa. Sin funciones innecesarias, solo soluciones directas.",
    icon: <Settings2 className="w-8 h-8 text-blue-600" />,
    tag: "Custom Dev"
  },
  {
    title: "CampErp Modular",
    desc: "Arquitectura escalable que crece con tu negocio. Gestión de inventarios y reportes técnicos con precisión absoluta.",
    icon: <Layers className="w-8 h-8 text-slate-700" />,
    tag: "ERP"
  },
  {
    title: "Automatización de Procesos",
    desc: "Sustituimos flujos manuales por procesos digitales autónomos, eliminando el error humano y optimizando tiempos operativos.",
    icon: <Workflow className="w-8 h-8 text-blue-800" />,
    tag: "Optimization"
  },
  {
    title: "Telemetría Industrial",
    desc: "Conexión directa entre software y maquinaria (MAM-6090). Monitoreo de variables críticas en tiempo real desde cualquier dispositivo.",
    icon: <MonitorCheck className="w-8 h-8 text-blue-600" />,
    tag: "IoT & Hardware"
  },
  {
    title: "Seguridad & Nube",
    desc: "Implementación de servidores robustos y despliegue multi-nube para que tu sistema de automatización nunca se detenga.",
    icon: <ShieldCheck className="w-8 h-8 text-slate-600" />,
    tag: "Infrastructure"
  }
];

const Services = () => {
  return (
    <section id="servicios" className="py-32 bg-white relative">
      {/* Fondo técnico sutil */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Añadido max-w-7xl y mx-auto para centrado global */}
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Encabezado centrado */}
        <div className="max-w-3xl mb-24 mx-auto text-center flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-[2px] bg-blue-600"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600">Ingeniería de Software</span>
            <div className="w-10 h-[2px] bg-blue-600"></div>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase italic tracking-tighter leading-none mb-8">
            Diseñamos el cerebro <br /> 
            <span className="text-blue-600 underline decoration-slate-200 underline-offset-8 italic">de tu operación</span>
          </h2>
          
          <p className="text-slate-500 text-lg font-light leading-relaxed max-w-xl">
            No adaptamos tu empresa a un software; creamos la solución digital que resuelve los desafíos específicos de tu negocio.
          </p>
        </div>

        {/* Grid de Soluciones centrado por el max-width del padre */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {services.map((s, i) => (
            <div 
              key={i} 
              className="group p-10 bg-slate-50 border border-slate-100 rounded-3xl transition-all duration-500 hover:bg-white hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] hover:-translate-y-2"
            >
              <div className="mb-8 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                {s.icon}
              </div>
              
              <span className="text-[9px] font-black text-slate-400 group-hover:text-blue-500 uppercase tracking-widest transition-colors">
                {s.tag}
              </span>
              
              <h3 className="text-xl font-bold text-slate-900 mt-3 mb-4">{s.title}</h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {s.desc}
              </p>

              <div className="flex items-center gap-2 text-[10px] font-black text-slate-900 uppercase tracking-tighter cursor-pointer group-hover:gap-4 transition-all">
                Ver caso de éxito
                <ArrowRight className="w-3 h-3 text-blue-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;