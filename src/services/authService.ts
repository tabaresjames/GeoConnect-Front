import api from "./api";
import { saveToken } from "../storage/authStorage";
import { LoginResponse } from "../types/auth";

interface RegisterRequest {
  nombre: string;
  correo: string;
  contrasena: string;
}

interface LoginData {
  correo: string;
  contrasena: string;
}

// ==========================
// REGISTRO
// ==========================
export const register = async (data: RegisterRequest) => {
  try {

    const response = await api.post(
      "/Usuario/CreateUser",
      data
    );

    return {
      mensaje: response.data.mensaje,
      datos: response.data.datos,
    };

  } catch (error: any) {

    console.log("ERROR REGISTER:", error.response?.data);

    throw {
      mensaje:
        error.response?.data?.mensaje ||
        "No se pudo crear la cuenta",
    };
  }
};

// ==========================
// LOGIN
// ==========================
export const login = async (
  data: LoginData
): Promise<LoginResponse> => {
  try {
    const response = await api.post<LoginResponse>(
      "/Auth/login",
      data
    );

    // Guardar token
    await saveToken(response.data.token);

    return response.data;
  } catch (error: any) {
    console.log("ERROR LOGIN:", error.response?.data || error);

    throw error.response?.data || {
      mensaje: "Error al iniciar sesión",
    };
  }
};