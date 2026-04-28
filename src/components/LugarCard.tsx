import { View, Text, Image, TouchableOpacity, Animated } from "react-native";
import { useRouter } from "expo-router";
import { useState, useRef,useContext } from "react";
import { FavoritosContext } from "../context/FavoritosContext";
export default function LugarCard({ lugar }: any) {
  const router = useRouter();
  const { favoritos, toggleFavorito } = useContext(FavoritosContext) ;
  const esFavorito = favoritos.includes(lugar.id);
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
    <TouchableOpacity onPress={() => router.push(`/lugar/${lugar.id}` as any)}>
      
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
            toggleFavorito(lugar.id);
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

        {/* IMAGEN */}
        <Image
          source={{ uri: lugar.imagen }}
          style={{ width: "100%", height: 180 }}
        />

        {/* INFO */}
        <View style={{ padding: 15 }}>
          <Text
            style={{ color: "white", fontSize: 18, fontWeight: "bold" }}
          >
            {lugar.nombre}
          </Text>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 5,
            }}
          >
            <Text style={{ color: "#94a3b8" }}>
              📍 {lugar.ubicacion}</Text>

            <Text style={{ color: "#94a3b8" }}>
              ⭐ {lugar.rating}
            </Text>
            
          </View>
        </ View>

      </View>

    </TouchableOpacity>
  );
}