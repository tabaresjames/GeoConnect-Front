import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet,
  ActivityIndicator
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useAuth } from "../../src/context/AuthContext";
import ComentariosModal from "../../src/components/ComentariosModal"; 
import HybridMap from "../../src/components/Mapas/mapHibri"; 

// 🚀 SOLUCIÓN: Quitamos axios directo e importamos tu servicio limpio
import { getTodosLosLugares } from "../../src/services/lugarService"; 

export default function LugarDetalle() {
  const { id } = useLocalSearchParams();
  const { user } = useAuth(); 
  
  const [lugar, setLugar] = useState<any>(null);
  const [mostrarComentarios, setMostrarComentarios] = useState(false);

  // 🚀 Petición HTTP usando la arquitectura de servicios limpia
  useEffect(() => {
    const cargarLugar = async () => {
      try {
        // El servicio maneja de forma segura la petición a través de api.ts sin usar "window"
        const lugares = await getTodosLosLugares();

        // Buscamos el lugar que coincida con el ID que viene por parámetros
        const encontrado = lugares.find(
          (l: any) => l.idLugar === Number(id)
        );

        setLugar(encontrado);
      } catch (error) {
        console.log("ERROR DETALLE CON SERVICIO:", error);
      }
    };

    if (id) {
      cargarLugar();
    }
  }, [id]);

  if (!lugar) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#38bdf8" />
        <Text style={{ color: "#94a3b8", marginTop: 10 }}>Cargando destino turístico...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      <Image 
        source={{ 
          uri: lugar.fotoUrl || "https://via.placeholder.com/300" 
        }} 
        style={styles.image} 
      />

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{lugar.nombreLugar || "Lugar Turístico"}</Text>
        
        <Text style={styles.location}>🆔 Código del Lugar: {lugar.idLugar}</Text>

        <Text style={styles.description}>
          ¡Bienvenido a uno de los destinos turísticos más destacados de nuestra guía! Explora y disfruta de todo lo que este maravilloso lugar tiene para ofrecerte.
        </Text>

        <View style={styles.divider} />

        <HybridMap 
          destino={{
            latitude: lugar.latitud,
            longitude: lugar.longitud,
          }}
        />

        <TouchableOpacity
          onPress={() => setMostrarComentarios(true)}
          style={styles.commentButton}
          activeOpacity={0.8}
        >
          <Text style={styles.commentButtonText}>
            Ver comentarios 💬
          </Text>
        </TouchableOpacity>

      </View>

      <ComentariosModal
        visible={mostrarComentarios}
        onClose={() => setMostrarComentarios(false)}
        idLugar={Number(lugar.idLugar)} 
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0f172a" },
  center: { justifyContent: "center", alignItems: "center" },
  image: { width: "100%", height: 250 },
  contentContainer: { padding: 20 },
  title: { color: "white", fontSize: 26, fontWeight: "bold" },
  location: { color: "#94a3b8", marginTop: 8, fontSize: 14, fontWeight: "500" },
  description: { color: "#cbd5e1", marginTop: 15, lineHeight: 22, fontSize: 15 },
  divider: { height: 1, backgroundColor: "#334155", marginVertical: 25 },
  commentButton: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
    marginTop: 25
  },
  commentButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});