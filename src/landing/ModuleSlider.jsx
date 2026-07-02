import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Importar estilos de Swiper
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const modules = [
  {
    title: "Gestión de Ventas & Cotizaciones",
    features: ["Cotizador dinámico", "Facturación electrónica", "Seguimiento de prospectos"],
    icon: "💰",
    color: "from-blue-600 to-blue-400"
  },
  {
    title: "Control de Almacén e Inventarios",
    features: ["Kardex automatizado", "Alertas de stock mínimo", "Gestión de proveedores"],
    icon: "📦",
    color: "from-cyan-600 to-cyan-400"
  },
  {
    title: "Gestión de Servicios Técnicos",
    features: ["Órdenes de trabajo digitales", "Reportes de servicio", "Historial de mantenimiento"],
    icon: "🛠️",
    color: "from-indigo-600 to-indigo-400"
  },
  {
    title: "Arquitectura Escalable",
    features: ["Diseño basado en módulos", "Nube de alta disponibilidad", "Seguridad de datos"],
    icon: "🚀",
    color: "from-slate-700 to-slate-900"
  }
];

const ModuleSlider = () => {
  return (
    <section className="py-24 bg-[#0f172a] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-500 font-mono text-sm tracking-[0.3em] uppercase mb-4">Ecosistema CampErp</h2>
          <h3 className="text-4xl font-bold text-white">Potencia Modular para tu Empresa</h3>
        </div>

        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper !pb-14"
          breakpoints={{
            640: { slidesPerView: 1 },
            1024: { slidesPerView: 3 },
          }}
        >
          {modules.map((m, i) => (
            <SwiperSlide key={i}>
              <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700 p-8 rounded-3xl h-[400px] flex flex-col justify-between hover:border-blue-500/50 transition-all group">
                <div>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-3xl mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    {m.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4">{m.title}</h4>
                  <ul className="space-y-3">
                    {m.features.map((f, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-400 text-sm">
                        <span className="text-blue-500">▹</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 text-[10px] font-mono text-slate-500 uppercase tracking-widest italic">
                  Módulo Integrado v2.0
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ModuleSlider;