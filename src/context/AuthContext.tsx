import React, { createContext, useContext, useEffect, useState } from "react";
import { saveToken, getToken, removeToken } from "../storage/authStorage";
import { decodeToken, JwtPayload } from "../utils/jwt"; // 🔥 Importación lista

type AuthContextType = {
  token: string | null;
  user: JwtPayload | null; // 🔥 Agregado al tipo del contexto
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => Promise<void>; 
  logout: () => Promise<void>;
};


const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<JwtPayload | null>(null); // 🔥 Estado agregado debajo de token
  const [isLoading, setIsLoading] = useState(true);

  // Auto-login al abrir la app
  useEffect(() => {
    loadToken();
  }, []);

  // 🔥 Modificado según la instrucción para decodificar al iniciar la app
  const loadToken = async () => {
    try {
      const storedToken = await getToken();
      if (storedToken) {
        setToken(storedToken);
        const decoded = decodeToken(storedToken); // Decodifica el token guardado
        setUser(decoded); // Guarda los datos del usuario en el estado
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
      await saveToken(newToken); 
      setToken(newToken);        
      
      // ✨ Extra: También decodificamos en el login para que la info esté disponible de inmediato
      const decoded = decodeToken(newToken);
      setUser(decoded);
    } catch (error) {
      console.log("ERROR AL GUARDAR EL TOKEN:", error);
    }
  };

  // Logout: Limpia el dispositivo y resetea el estado
  const logout = async () => {
    try {
      await removeToken();
      setToken(null);
      setUser(null); // ✨ Extra: Limpiamos los datos del usuario al cerrar sesión
    } catch (error) {
      console.log("ERROR AL ELIMINAR EL TOKEN:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user, // 🔥 Pasado al Provider para consumirse globalmente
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