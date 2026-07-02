const Footer = () => {
  return (
    <footer className="bg-white py-10 border-t border-gray-100 text-center">
      <div className="container mx-auto px-6">
        <p className="font-bold text-slate-800 text-lg">Campian Technology</p>
        <p className="text-gray-500 mt-2 text-sm">
          © {new Date().getFullYear()} Ingeniería y Desarrollo de Software. Todos los derechos reservados.
        </p>
        <div className="mt-4 flex justify-center gap-6">
          <a href="#" className="text-gray-400 hover:text-blue-600">LinkedIn</a>
          <a href="#" className="text-gray-400 hover:text-green-600">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;