// src/landing/LandingPage.jsx
import React from 'react';
import Hero from './Hero';
import Services from './Services';
import ModuleSlider from './ModuleSlider'; // El carrusel de CampErp
import Projects from './Projects';       // Los casos de éxito IoT
import About from './About';
import Contact from './Contact';
import Footer from './Footer';

const LandingPage = () => {
  return (
    <div className="bg-[#020617] min-h-screen">
      {/* 1. Impacto visual y acceso al sistema */}
      <Hero />

      {/* 2. Qué hacemos: Habilidades y tecnologías */}
      <Services />

      {/* 3. Software Modular: El slider de Ventas, Almacén y Servicios */}
      <ModuleSlider />

      {/* 4. Casos Reales: Telemetría y arranque remoto de PLC */}
      <Projects />

      {/* 5. Quiénes somos: Metodologías y enfoque IoT responsivo */}
      <About />

      {/* 6. Conversión: Cierre de negocios y consultoría */}
      <Contact />

      {/* 7. Pie de página profesional */}
      <Footer />
    </div>
  );
};

export default LandingPage;