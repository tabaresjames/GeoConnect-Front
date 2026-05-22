import React from "react";
import { View, Text, Image, TouchableOpacity, Animated } from "react-native";
import { useRouter } from "expo-router";
import { useRef, useContext } from "react";
import { FavoritosContext } from "../context/FavoritosContext";

// 💡 Quitamos 'useLocalSearchParams' de aquí porque esta tarjeta ENVÍA datos, no los recibe.

export default function LugarCard({ lugar }: any) {
  const router = useRouter();
  const { favoritos, toggleFavorito } = useContext(FavoritosContext);

  // 1️⃣ Sincronizado: Ahora evalúa usando idLugar
  const esFavorito = favoritos.includes(lugar.idLugar);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // 🔥 Animación del corazón
  const animarCorazon = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.4,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    // 🚀 Navegación optimizada mandando los parámetros a la pantalla de detalle
    <TouchableOpacity
      onPress={() => router.push({
        pathname: `/lugar/${lugar.idLugar}`,
        params: {
          nombre: lugar.nombreLugar,
          imagen: lugar.fotoUrl
        }
      } as any)}
    >
      <View
        style={{
          backgroundColor: "#1e293b",
          borderRadius: 20,
          marginBottom: 15,
          overflow: "hidden",
        }}
      >

        {/* ❤️ BOTÓN FAVORITO */}
        <TouchableOpacity
          onPress={() => {
            toggleFavorito(lugar.idLugar);
            animarCorazon();
          }}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            zIndex: 2,
            backgroundColor: "rgba(0,0,0,0.4)",
            borderRadius: 20,
            padding: 8,
          }}
        >
          <Animated.Text
            style={{
              fontSize: 18,
              transform: [{ scale: scaleAnim }],
            }}
          >
            {esFavorito ? "❤️" : "🤍"}
          </Animated.Text>
        </TouchableOpacity>

        {/* 2️⃣ IMAGEN CON FALLBACK */}
        <Image
          source={{
            uri: lugar.fotoUrl || "https://via.placeholder.com/300"
          }}
          style={{ width: "100%", height: 180 }}
        />

        {/* INFO */}
        <View style={{ padding: 15 }}>
          {/* 3️⃣ Sincronizado con la Base de Datos */}
          <Text
            style={{ color: "white", fontSize: 18, fontWeight: "bold" }}
          >
            {lugar.nombreLugar}
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 10,
            }}
          >

            <Text style={{ color: "#facc15", fontWeight: "bold" }}>
              ⭐ {lugar.calificacionPromedio?.toFixed(1) || "0.0"}
            </Text>

            <Text style={{ color: "#94a3b8" }}>
              💬 {lugar.cantidadComentarios || 0}
            </Text>

          </View>
        </View>

      </View>

    </TouchableOpacity>
  );
}