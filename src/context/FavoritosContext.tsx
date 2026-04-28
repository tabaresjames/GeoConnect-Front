import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const FavoritosContext = createContext<any>(null);

export const FavoritosProvider = ({ children }: any) => {
  const [favoritos, setFavoritos] = useState<number[]>([]);

  //  Cargar favoritos al iniciar
  useEffect(() => {
    cargarFavoritos();
  }, []);

  const cargarFavoritos = async () => {
    try {
      const data = await AsyncStorage.getItem("favoritos");
      if (data) {
        setFavoritos(JSON.parse(data));
      }
    } catch (error) {
      console.log("Error cargando favoritos", error);
    }
  };

  //  Guardar favoritos
  const toggleFavorito = async (id: number) => {
    let nuevosFavoritos;

    if (favoritos.includes(id)) {
      nuevosFavoritos = favoritos.filter(f => f !== id);
    } else {
      nuevosFavoritos = [...favoritos, id];
    }

    setFavoritos(nuevosFavoritos);
    await AsyncStorage.setItem("favoritos", JSON.stringify(nuevosFavoritos));
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
};