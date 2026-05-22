import api from "./api";

export interface LugarMapa {
  idLugar: number;
  nombreLugar: string;
  latitud: number;
  longitud: number;
  fotoUrl?: string;
}

export const getTodosLosLugares = async (): Promise<LugarMapa[]> => {

  const response = await api.get("/Lugar/mapa");

  return response.data;
};

export const getLugaresPopulares = async () => {

  const response = await api.get("/Lugar/populares");

  return response.data;

};