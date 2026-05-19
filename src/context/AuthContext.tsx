import React, { createContext, useContext, useEffect, useState } from "react";
import { saveToken, getToken, removeToken } from "../storage/authStorage";

type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => Promise<void>; // Asíncrono para esperar al almacenamiento
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Auto-login al abrir la app
  useEffect(() => {
    loadToken();
  }, []);

  const loadToken = async () => {
    try {
      const storedToken = await getToken();
      if (storedToken) {
        setToken(storedToken);
      }
    } catch (error) {
      console.log("ERROR LOAD TOKEN:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Login: Guarda en persistencia local y actualiza el estado global
  const login = async (newToken: string) => {
    try {
      await saveToken(newToken); // Primero aseguramos que se guarde en el dispositivo
      setToken(newToken);        // Luego cambiamos el estado para dar acceso a la app
    } catch (error) {
      console.log("ERROR AL GUARDAR EL TOKEN:", error);
    }
  };

  // Logout: Limpia el dispositivo y resetea el estado
  const logout = async () => {
    try {
      await removeToken();
      setToken(null);
    } catch (error) {
      console.log("ERROR AL ELIMINAR EL TOKEN:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);