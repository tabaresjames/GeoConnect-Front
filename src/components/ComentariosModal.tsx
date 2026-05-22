import React, { useEffect, useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
// 🚀 PASO 1 — Imports modificados con crearComentario
import {
  crearComentario,
  getComentariosPorLugar
} from "../services/comentarioService";
// 🚀 PASO 3 — Importar Auth
import { useAuth } from "../context/AuthContext";

interface Props {
  visible: boolean;
  onClose: () => void;
  idLugar: number;
}

export default function ComentariosModal({
  visible,
  onClose,
  idLugar,
}: Props) {

  const [comentarios, setComentarios] = useState<any[]>([]);
  
  // 🚀 PASO 4 — Nuevos estados agregados para el DTO
  const [textoComentario, setTextoComentario] = useState("");
  const [calificacion, setCalificacion] = useState(5); // Valor por defecto de 5 estrellas ✅

  // 🚀 PASO 5 — Extraer user del contexto global
  const { user } = useAuth();

  useEffect(() => {
    if (visible) {
      cargarComentarios();
    }
  }, [visible]);

  const cargarComentarios = async () => {
    try {
      const data = await getComentariosPorLugar(idLugar);
      setComentarios(data);
    } catch (error) {
      console.log("ERROR COMENTARIOS:", error);
    }
  };

  // 🚀 PASO 6 — Función publicar comentario conectada al backend
  const publicarComentario = async () => {
    if (!textoComentario.trim()) return;

    try {
      await crearComentario({
        idUsuario: Number(user?.sub), // Usa idUsuario o el fallback del sub del token
        idLugar: idLugar,
        textoComentario: textoComentario,
        calificacion: calificacion,
        tipoAccion: "COMENTARIO"
      });

      setTextoComentario("");
      setCalificacion(5); // 🔄 Resetea a 5 estrellas para el próximo comentario
      cargarComentarios(); // 🔄 Recarga la lista inmediatamente

    } catch (error) {
      console.log("ERROR PUBLICANDO:", error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>

          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Comentarios 💬</Text>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✖</Text>
            </TouchableOpacity>
          </View>

          {/* 🚀 PASO 8 — AGREGAR INPUT UI (Justo debajo del HEADER) */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Escribe un comentario..."
              placeholderTextColor="#94a3b8"
              value={textoComentario}
              onChangeText={setTextoComentario}
              style={styles.input}
            />

            <TouchableOpacity
              onPress={publicarComentario}
              style={styles.sendButton}
            >
              <Text style={styles.sendText}>
                Enviar
              </Text>
            </TouchableOpacity>
          </View>

          {/* 🚀 PASO 2 — AGREGAR UI DE ESTRELLAS (Debajo del TextInput) */}
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setCalificacion(star)}
                activeOpacity={0.7}
              >
                <Text
                  style={{
                    fontSize: 30,
                    marginRight: 5,
                  }}
                >
                  {star <= calificacion ? "⭐" : "☆"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* LISTA */}
          <FlatList
            data={comentarios}
            keyExtractor={(item) => item.idComentario?.toString() || Math.random().toString()}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.commentCard}>
                {/* 7️⃣ Mapeo DTO: item.autor o item.nombreUsuario */}
                <Text style={styles.autor}>
                  {item.autor || item.nombreUsuario || "Usuario"}
                </Text>

                {/* 🚀 PASO 4 — MOSTRAR ESTRELLAS EN COMENTARIOS (Con protección de nulos) */}
                <Text style={{ color: "#facc15", marginBottom: 5, fontSize: 14 }}>
                  {"⭐".repeat(item.calificacion || 5)}
                </Text>

                {/* 7️⃣ Mapeo DTO: item.comentario o item.textoComentario */}
                <Text style={styles.comentario}>
                  {item.comentario || item.textoComentario}
                </Text>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>Sé el primero en dejar un comentario... ✍️</Text>
            }
          />

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  modalContainer: {
    backgroundColor: "#0f172a",
    height: "75%", // Ajustado levemente para acomodar las estrellas sin colapsar el espacio
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  close: {
    color: "white",
    fontSize: 22,
  },

  commentCard: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.03)",
  },

  autor: {
    color: "#3b82f6",
    fontWeight: "bold",
    marginBottom: 5,
  },

  comentario: {
    color: "white",
  },

  emptyText: {
    color: "#94a3b8",
    textAlign: "center",
    marginTop: 20,
  },

  // 🚀 PASO 9 — ESTILOS COMPLEMENTARIOS INTEGRADOS
  inputContainer: {
    flexDirection: "row",
    marginBottom: 5, // Reducido un poco para darle espacio a las estrellas
    height: 50,
  },

  input: {
    flex: 1,
    backgroundColor: "#1e293b",
    borderRadius: 15,
    paddingHorizontal: 15,
    color: "white",
    marginRight: 10,
  },

  sendButton: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: 15,
  },

  sendText: {
    color: "white",
    fontWeight: "bold",
  },

  // 🚀 PASO 3 — NUEVO ESTILO DE CONTENEDOR DE ESTRELLAS
  starsContainer: {
    flexDirection: "row",
    marginBottom: 15,
    marginTop: 10,
  },
});