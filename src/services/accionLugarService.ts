import api from "./api";

export interface ToggleAccionRequest {
  idUsuario: number;
  idLugar: number;
  tipoAccion: string;
}

export const toggleAccion = async (
  data: ToggleAccionRequest
) => {

  const response = await api.post(
    "/AccionLugar/toggle-accion",
    data
  );

  return response.data;
};

export const getMisAcciones = async (
  idUsuario: number,
  tipoAccion?: string
) => {

  const response = await api.get(
    `/AccionLugar/mis-acciones/${idUsuario}`,
    {
      params: {
        tipoAccion,
      },
    }
  );

  return response.data;
};