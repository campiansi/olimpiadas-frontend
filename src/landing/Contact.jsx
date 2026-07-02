const Contact = () => {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl font-bold mb-8">¿Listo para optimizar tu empresa?</h2>
        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-md">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <input type="text" placeholder="Nombre completo" className="bg-white/10 border border-white/20 p-3 rounded-lg focus:outline-none focus:border-blue-500" />
            <input type="email" placeholder="Correo electrónico" className="bg-white/10 border border-white/20 p-3 rounded-lg focus:outline-none focus:border-blue-500" />
            <textarea placeholder="Cuéntanos sobre tu proyecto" className="md:col-span-2 bg-white/10 border border-white/20 p-3 rounded-lg h-32 focus:outline-none focus:border-blue-500"></textarea>
            <button className="md:col-span-2 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold transition">Enviar Mensaje</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;