import React, { createContext, useState, useContext, ReactNode, useEffect } from "react";
import axios from "axios";
import { ApiWebURL } from "../utils/Index";

export const UserRole = {
    adminOlimpiadas: "ADMIN_OLIMPIADAS",
    representanteInstitucion: "REPRESENTANTE_INSTITUCION",
    mesaControl: "MESA_CONTROL",
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

interface UserType {
    id_usuario: number;
    name: string;
    email: string;
    rol: UserRole;
}

interface AuthContextType {
    user: UserType | null;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    setUser: React.Dispatch<React.SetStateAction<UserType | null>>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserType | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (token && storedUser) {
            try {
                setUser(JSON.parse(storedUser));
                axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
            } catch {
                logout();
            }
        }
        setLoading(false);
    }, []);

    const login = async (
        email: string,
        password: string
    ): Promise<boolean> => {

        try {

            const response = await axios.post(
                `${ApiWebURL}/auth/login`,
                {
                    email,
                    password
                }
            );

            const result = response.data;

            console.log(result);

            if (
                !result?.message?.token ||
                !result?.message?.user
            ) {
                return false;
            }

            // =====================================
            // USER COMPLETO DEL BACKEND
            // =====================================
            const backendUser = {
                ...result.message.user,
                rol: result.message.rol
            };

            // =====================================
            // LOCAL STORAGE
            // =====================================
            localStorage.setItem(
                "token",
                result.message.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(backendUser)
            );

            localStorage.setItem(
                "rol",
                result.message.rol
            );

            // =====================================
            // AXIOS
            // =====================================
            axios.defaults.headers.common[
                "Authorization"
            ] = `Bearer ${result.message.token}`;

            // =====================================
            // STATE
            // =====================================
            setUser(backendUser);

            return true;

        } catch (error) {

            console.error(
                "Login Error:",
                error
            );

            return false;

        }

    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("userRole");
        delete axios.defaults.headers.common["Authorization"];
    };

    if (loading) return <div className="flex h-screen items-center justify-center">Verificando sesión...</div>;

    return (
        <AuthContext.Provider value={{ user, login, logout, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth debe ser usado dentro de AuthProvider");
    return context;
};