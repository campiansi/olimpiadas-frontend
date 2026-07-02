import React, { useState, useEffect } from 'react';
import { useAuth } from "../context/authContext";
import { useNavigate } from 'react-router-dom';
import route from '../helpers/Routes';

import {
  ArrowRight,
  Loader2,
  Mail,
  Lock,
  Trophy,
} from 'lucide-react';



const Login = () => {

  const { login, user } = useAuth();

  // Recuperar email persistido
  const [email, setEmail] = useState(
    localStorage.getItem("email") || ''
  );

  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [rememberMe, setRememberMe] = useState(
    localStorage.getItem("rememberMe") === "true"
  );

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Redireccionar si ya inició sesión
  useEffect(() => {
    if (user) {
      navigate(route.inicio, { replace: true });
    }
  }, [user, navigate]);

  // Login
  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");
    setLoading(true);

    try {

      const success = await login(email, password);

      if (success) {

        // Guardar email si rememberMe está activo
        if (rememberMe) {

          localStorage.setItem("rememberMe", "true");
          localStorage.setItem("email", email);

        } else {

          localStorage.removeItem("rememberMe");
          localStorage.removeItem("email");

        }

      } else {

        setError("Credenciales no reconocidas por el sistema.");

      }

    } catch (err) {

      setError("Error de red: El servidor no responde.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen w-full flex bg-[#f8fafc] overflow-hidden">

      {/* ================================================= */}
      {/* PANEL IZQUIERDO */}
      {/* ================================================= */}

      <div className="hidden lg:flex lg:w-1/2 bg-[#0a192f] relative items-center justify-center p-12 overflow-hidden">

        {/* Fondo decorativo */}
        <div className="absolute inset-0 opacity-20">

          <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-400 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600 rounded-full blur-3xl"></div>

        </div>

        {/* Líneas decorativas */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="relative z-10 flex flex-col items-center text-center">

         

          {/* Badge */}
          <div className="mb-6 flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/20 px-4 py-2 rounded-full">

            <Trophy
              size={18}
              className="text-cyan-400"
            />

            <span className="text-cyan-300 text-sm font-bold uppercase tracking-wider">
              Sistema Deportivo Nacional
            </span>

          </div>

          {/* Texto */}
          <h1 className="text-5xl font-black text-white mb-6 tracking-tight leading-tight">

            Olimpiadas <br />

            <span className="text-cyan-400">
              Perú
            </span>

          </h1>

          <p className="text-slate-300 text-lg max-w-xl leading-relaxed">

            Plataforma oficial de gestión deportiva para las
            Olimpiadas Perú. Administra instituciones,
            delegaciones, equipos, participantes,
            competencias y eventos deportivos desde un
            entorno centralizado y seguro.

          </p>

        </div>

      </div>

      {/* ================================================= */}
      {/* PANEL DERECHO */}
      {/* ================================================= */}

      <div className="w-full lg:w-1/2 flex justify-center items-center bg-white p-6">

        <div className="w-full max-w-md">

          {/* Header */}
          <div className="mb-10">

            <div className="flex items-center gap-3 mb-5">

              <div className="bg-[#0061af]/10 p-3 rounded-2xl">

                <Trophy
                  className="text-[#0061af]"
                  size={26}
                />

              </div>

              <div>

                <h2 className="text-3xl font-black text-slate-900 uppercase italic leading-tight">

                  Olimpiadas Perú

                </h2>

                <p className="text-slate-500 text-sm">
                  Plataforma Deportiva
                </p>

              </div>

            </div>

            <h3 className="text-4xl font-black text-slate-900 leading-tight">

              Terminal de{" "}

              <span className="text-[#0061af]">
                Acceso
              </span>

            </h3>

            <p className="text-slate-500 mt-3 leading-relaxed">

              Ingrese sus credenciales para acceder al
              sistema oficial de gestión de Olimpiadas Perú.

            </p>

          </div>

          {/* Formulario */}
          <form
            className="space-y-6"
            onSubmit={handleSubmit}
          >

            {/* EMAIL */}
            <div className="space-y-2">

              <label className="text-xs font-black uppercase text-slate-600 tracking-wide">

                Correo electrónico

              </label>

              <div className="relative">

                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="usuario@olimpiadasperu.com"
                  className="
                    w-full
                    pl-12
                    pr-5
                    py-4
                    rounded-2xl
                    border
                    border-slate-300
                    bg-slate-50
                    text-slate-900
                    placeholder:text-slate-400
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#0061af]
                    focus:border-[#0061af]
                    transition-all
                  "
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div className="space-y-2">

              <label className="text-xs font-black uppercase text-slate-600 tracking-wide">

                Contraseña

              </label>

              <div className="relative">

                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="
                    w-full
                    pl-12
                    pr-5
                    py-4
                    rounded-2xl
                    border
                    border-slate-300
                    bg-slate-50
                    text-slate-900
                    placeholder:text-slate-400
                    focus:outline-none
                    focus:ring-2
                    focus:ring-[#0061af]
                    focus:border-[#0061af]
                    transition-all
                  "
                />

              </div>

            </div>

            {/* RECORDAR */}
            <div className="flex items-center justify-between">

              <label className="flex items-center gap-3 cursor-pointer">

                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                  className="
                    h-5
                    w-5
                    rounded
                    border-slate-300
                    text-[#0061af]
                    focus:ring-[#0061af]
                  "
                />

                <span className="text-xs font-bold uppercase text-slate-600">

                  Confiar en este equipo

                </span>

              </label>

            </div>

            {/* ERROR */}
            {error && (

              <div
                className="
                  p-4
                  rounded-2xl
                  bg-red-50
                  border
                  border-red-200
                  text-red-600
                  text-xs
                  font-bold
                  uppercase
                "
              >

                {error}

              </div>

            )}

            {/* BOTÓN */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                py-4
                rounded-2xl
                bg-[#0a192f]
                hover:bg-[#112240]
                text-white
                font-black
                uppercase
                tracking-wide
                flex
                items-center
                justify-center
                gap-3
                transition-all
                disabled:opacity-70
                disabled:cursor-not-allowed
                shadow-lg
                hover:shadow-2xl
              "
            >

              {loading ? (

                <>

                  <Loader2
                    className="animate-spin"
                    size={20}
                  />

                  Verificando...

                </>

              ) : (

                <>

                  Acceder al Sistema

                  <ArrowRight size={18} />

                </>

              )}

            </button>

          </form>

          {/* Footer */}
          <div className="mt-10 text-center">

            <p className="text-xs text-slate-400 uppercase tracking-wide">

              © 2026 Olimpiadas Perú · Plataforma Oficial

            </p>

          </div>

        </div>

      </div>

    </div>

  );

};

export default Login;