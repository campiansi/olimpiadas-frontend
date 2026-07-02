import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import route from '../helpers/Routes';

// Importar el nuevo componente de la Landing
import LandingPage from '../landing/LandingPage';

// Componentes Generales
import Perfil from './Perfil';
import Inicio from './Inicio';
import MainLayout from '../common/MainLayout';
import PanelControl from './PanelControl';
import Login from './Login';
import Reportes from './Reportes/Reportes';
import Usuarios from './Usuarios';
import { AuthProvider } from '../context/AuthContext';

import Institucion from './Institucion/Institucion'


function MyApp() {
    const location = useLocation();

    // Ahora validamos si es una página "externa" (Landing o Login)
    // para ocultar el MainLayout y ajustar el fondo
    const isPublicPage = location.pathname === '/' || location.pathname === route.login;

    return (
        <AuthProvider>
            {/* Contenedor principal sin overflow-hidden para permitir que la Landing use el scroll natural del body */}
            <div className="flex min-h-screen bg-white">

                {/* El layout (sidebar/header) solo se muestra en rutas privadas */}
                {!isPublicPage && <MainLayout />}

                <main className={`flex-1 transition-all duration-300 ${!isPublicPage
                    ? 'pt-16 p-4 bg-gray-100 min-h-screen overflow-y-auto' // Estilo para el Dashboard
                    : 'w-full' // La LandingPage se encarga de su propio padding y scroll
                    }`}>
                    <Routes>
                        {/* --- RUTA DE INICIO (PÚBLICA) --- */}
                        <Route path="/" element={<LandingPage />} />

                        {/* --- RUTA DE LOGIN --- */}
                        <Route path={route.login} element={<Login />} />

                        {/* --- RUTAS PRIVADAS (SISTEMA) --- */}
                        {/* Es buena práctica envolver estas en un componente de Protección de Rutas */}
                        <Route path={route.inicio} element={<Inicio />} />
                        <Route path={route.perfil} element={<Perfil />} />
                        <Route path={route.usuarios} element={<Usuarios />} />
              
                        <Route path={route.panelcontrol} element={<PanelControl />} />
                        <Route path={route.reportes} element={<Reportes />} />
                         <Route path={route.institucion} element={<Institucion />} />


                        {/* 404 / Fallback */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>
            </div>
        </AuthProvider>
    );
}

export default MyApp;