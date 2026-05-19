import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../src/context/AuthContext";
import LugarCard from "../../src/components/LugarCard";
import { lugares } from "../../src/data/lugares";

export default function Home() {
  const router = useRouter();
  const { logout } = useAuth();

  // Función para manejar el cierre de sesión
  const handleLogout = async () => {
    await logout();
    router.replace("/login"); // Te redirige al login de una vez limando el historial
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a", padding: 20, paddingTop: 40 }}>
      
      {/* HEADER: Título y Botón de Cerrar Sesión alineados */}
      <View style={{ 
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: 20 
      }}>
        <Text style={{
          color: "white",
          fontSize: 26,
          fontWeight: "bold",
        }}>
          Lugares turísticos 🌍
        </Text>

        {/* Botón de Cerrar Sesión estilizado y compacto para el Header */}
        <TouchableOpacity
          onPress={handleLogout}
          activeOpacity={0.7}
          style={{
            backgroundColor: "#ef4444",
            paddingHorizontal: 15,
            paddingVertical: 8,
            borderRadius: 10,
          }}
        >
          <Text style={{
            color: "white",
            fontWeight: "bold",
            fontSize: 14,
          }}>
            Salir
          </Text>
        </TouchableOpacity>
      </View>

      {/* LISTA DE LUGARES */}
      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <LugarCard lugar={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }} // Espacio extra al final del scroll
      />

    </View>
  );
}