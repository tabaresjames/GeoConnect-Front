import axios from "axios";

const API_URL = "http://192.168.1.6:5127/api";

export const getComentariosPorLugar = async (idLugar: number) => {
  const response = await axios.get(
    `${API_URL}/Comentario/por-lugar/${idLugar}`
  );
  return response.data;
};

export const crearComentario = async (data: {
  idUsuario: number;
  idLugar: number;
  textoComentario: string;
  calificacion: number;
  tipoAccion: string;
}) => {
  const response = await axios.post(
    `${API_URL}/Comentario/crear`,
    data
  );
  return response.data;
};

// 🚀 SINCRONIZADO CON TU BACKEND: Pide la lista de comentarios del usuario
export const getComentariosPorUsuario = async (idUsuario: number) => {
  const response = await axios.get(
    `${API_URL}/Comentario/por-usuario/${idUsuario}`
  );
  return response.data; // Retorna la lista [] hecha por tu servicio en .NET
};