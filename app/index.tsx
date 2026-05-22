import React from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect } from "expo-router";
import { useAuth } from "../src/context/AuthContext";

export default function Index() {
  // Desestructuramos el estado de carga y la validación de autenticación del contexto global
  const { isAuthenticated, isLoading } = useAuth();

  // ⏳ PASO 1: Mientras carga el AsyncStorage (Evita el parpadeo visual del Login)
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#0f172a", // Mantiene el fondo oscuro cyberpunk de GeoConnect
        }}
      >
        {/* Spinner de carga estilizado con el azul de la app */}
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  // 🔑 PASO 2: Si el usuario ya está autenticado (Tiene token válido), redirige al Home dentro de los Tabs
  if (isAuthenticated) {
    return <Redirect href="/(tabs)/home" />;
  }

  // 🚪 PASO 3: Si NO está autenticado (Token nulo), lo manda directo a loguearse
  return <Redirect href="/login" />;
}