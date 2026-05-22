import React, { createContext, useState, useEffect, useContext } from "react";
import { useAuth } from "./AuthContext"; // Ajusta la ruta según tu estructura
// 🚀 Importamos tus métodos y tipos reales tal cual los tienes definidos
import { getMisAcciones, toggleAccion } from "../services/accionLugarService"; 

type FavoritosContextType = {
  favoritos: number[]; // Almacena los IDs de los lugares favoritos
  toggleFavorito: (idLugar: number) => Promise<void>;
  loadingFavoritos: boolean;
};

export const FavoritosContext = createContext<FavoritosContextType>({} as FavoritosContextType);

export const FavoritosProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth(); // Extraemos el usuario actual de tu AuthContext
  const [favoritos, setFavoritos] = useState<number[]>([]);
  const [loadingFavoritos, setLoadingFavoritos] = useState<boolean>(false);

  // 🔄 Cada vez que cambie el usuario (login/logout/cambio de cuenta), recalculamos
  useEffect(() => {
    if (user && user.sub) {
      cargarFavoritosBackend(Number(user.sub));
    } else {
      setFavoritos([]); // Limpieza total si no hay sesión activa (adiós datos cruzados)
    }
  }, [user]);

  const cargarFavoritosBackend = async (idUsuario: number) => {
    setLoadingFavoritos(true);
    try {
      // 🚀 Consumimos tu servicio real pasándole el "FAVORITO" como tipoAccion opcional
      const data = await getMisAcciones(idUsuario, "Favorito");
      
      if (Array.isArray(data)) {
        // Mapeamos lo que devuelve tu API para quedarnos solo con el array de idLugar
        const idsFavoritos = data.map((item: any) => item.idLugar);
        setFavoritos(idsFavoritos);
      }
    } catch (error) {
      console.log("Error cargando favoritos con getMisAcciones:", error);
    } finally {
      setLoadingFavoritos(false);
    }
  };

  

  const toggleFavorito = async (idLugar: number) => {
    if (!user || !user.sub) return;
    const idUsuario = Number(user.sub);

    // 💡 Optimistic UI: Cambiamos el estado visual rápido en el celular para que se sienta fluido
    const existe = favoritos.includes(idLugar);
    if (existe) {
      setFavoritos(favoritos.filter(id => id !== idLugar));
    } else {
      setFavoritos([...favoritos, idLugar]);
    }
    

    try {
      // 🚀 Consumimos tu método real usando la estructura exacta de tu interfaz ToggleAccionRequest
      await toggleAccion({
        idUsuario: idUsuario,
        idLugar: idLugar,
        tipoAccion: "Favorito"
      });
    } catch (error) {
      console.log("Error al procesar toggleAccion en el servidor:", error);
      // Si la petición falla por red o base de datos, revertimos el cambio para no engañar al usuario
      if (existe) {
        setFavoritos([...favoritos, idLugar]);
      } else {
        setFavoritos(favoritos.filter(id => id !== idLugar));
      }
    }
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito, loadingFavoritos }}>
      {children}
    </FavoritosContext.Provider>
  );
};