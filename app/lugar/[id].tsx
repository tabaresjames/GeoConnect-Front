import React, { useState } from "react";
import { 
  View, 
  Text, 
  Image, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet 
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { lugares } from "../../src/data/lugares";

export default function LugarDetalle() {
  const { id } = useLocalSearchParams();
  const [comentario, setComentario] = useState("");
  
  // Estado inicial de comentarios
  const [comentarios, setComentarios] = useState([
    { usuario: "James", texto: "Un lugar increíble para visitar 🔥" },
    { usuario: "Laura", texto: "La vista desde arriba es espectacular 😍" }
  ]);

  const lugar = lugares.find(l => l.id === Number(id));

  if (!lugar) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Lugar no encontrado</Text>
      </View>
    );
  }

  const agregarComentario = () => {
    if (comentario.trim() === "") return;

    const nuevoComentario = {
      usuario: "Invitado",
      texto: comentario
    };

    setComentarios([nuevoComentario, ...comentarios]);
    setComentario("");
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: lugar.imagen }} style={styles.image} />

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{lugar.nombre}</Text>
        <Text style={styles.location}>📍 {lugar.ubicacion}</Text>
        <Text style={styles.description}>
          {/* {lugar.descripcion || "Este es uno de los destinos turísticos más visitados. Ideal para explorar y disfrutar."} */}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Comentarios 💬</Text>

        <TextInput
          value={comentario}
          onChangeText={setComentario}
          placeholder="Escribe un comentario..."
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />

        <TouchableOpacity onPress={agregarComentario} style={styles.button}>
          <Text style={styles.buttonText}>Publicar comentario</Text>
        </TouchableOpacity>

        {/* Lista de Comentarios */}
        <View style={styles.commentsList}>
          {comentarios.map((item, index) => (
            <View key={index} style={styles.commentCard}>
              <Text style={styles.commentUser}>{item.usuario}</Text>
              <Text style={styles.commentText}>{item.texto}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: "#0f172a" },
  image: { width: "100%", height: 250 },
  contentContainer: { padding: 20 },
  title: { color: "white", fontSize: 26, fontWeight: "bold" },
  location: { color: "#94a3b8", marginTop: 10, fontSize: 16 },
  description: { color: "white", marginTop: 20, lineHeight: 22 },
  divider: { height: 1, backgroundColor: "#334155", marginVertical: 25 },
  sectionTitle: { color: "white", fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 15,
    padding: 15,
    color: "white",
    backgroundColor: "#1e293b",
  },
  button: {
    backgroundColor: "#3b82f6",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
    alignItems: "center",
  },
  buttonText: { color: "white", fontWeight: "bold" },
  commentsList: { marginTop: 20 },
  commentCard: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  commentUser: { color: "#3b82f6", fontWeight: "bold", marginBottom: 5 },
  commentText: { color: "white", lineHeight: 20 },
  errorText: { color: "white", fontSize: 18 }
});