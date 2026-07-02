import { ApiWebURL } from "../utils/Index";

// ==========================================
// OBTENER TOKEN
// ==========================================
const getToken = () => {

  // CAMBIA "token" SI TU STORAGE USA OTRO NOMBRE
  return localStorage.getItem("token");

};

// ==========================================
// OBTENER ROLES
// ==========================================
export const getRoles = async () => {

  try {

    const token = getToken();

    const response = await fetch(
      `${ApiWebURL}/usuarios/roles`,
      {
        method: "GET",

        headers: {
          "Content-Type": "application/json",

          // TOKEN JWT
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    console.log("ROLES RESPONSE:", data);

    if (!response.ok) {

      throw new Error(
        data.message || "Error obteniendo roles"
      );

    }

    // TU BACKEND DEVUELVE:
    // {
    //   success: true,
    //   message: [...roles]
    // }

    return Array.isArray(data.message)
      ? data.message
      : [];

  } catch (error) {

    console.error(
      "Error en getRoles:",
      error
    );

    return [];

  }

};