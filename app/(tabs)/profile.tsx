import React, { useState, useContext, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { useRouter, useFocusEffect } from "expo-router"; // 🔥 Agregamos useFocusEffect para recargar al entrar
import { useAuth } from "../../src/context/AuthContext";
import { FavoritosContext } from "../../src/context/FavoritosContext"; // 🔥 Importamos el contexto de favoritos
// 🚀 CAMBIADO: Importamos el servicio real mapeado exactamente a tu controlador de .NET
import { getComentariosPorUsuario } from "../../src/services/comentarioService"; 

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  
  // 🔥 Extraemos el arreglo de favoritos globales para calcular su longitud instantánea
  const { favoritos } = useContext(FavoritosContext);

  // Estados para manejar el contador de comentarios reales y el loader
  const [totalComentarios, setTotalComentarios] = useState(0);
  const [loadingComentarios, setLoadingComentarios] = useState(false);

  // 🔥 Hook para recargar datos reales cada vez que el usuario navega y se para sobre la pestaña "Perfil"
  useFocusEffect(
    useCallback(() => {
      obtenerEstadisticasComentarios();
    }, [user])
  );

  const obtenerEstadisticasComentarios = async () => {
    if (!user || !user.sub) {
      setTotalComentarios(0);
      return;
    }
    
    setLoadingComentarios(true);
    try {
      // 🚀 Consumimos tu endpoint real: /api/Comentario/por-usuario/{IdUsuario}
      const listaComentarios = await getComentariosPorUsuario(Number(user.sub));
      
      // Validamos que el backend devuelva un arreglo y medimos su longitud
      if (Array.isArray(listaComentarios)) {
        setTotalComentarios(listaComentarios.length);
      } else {
        setTotalComentarios(0);
      }
    } catch (error) {
      console.log("Error trayendo estadísticas de comentarios desde el controlador:", error);
      setTotalComentarios(0);
    } finally {
      setLoadingComentarios(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/login"); // Asegúrate de que apunte a tu login raíz
  };

  // Inicial del nombre dinámico (Pintará la "J" de James automáticamente)
  const initial = user?.nombre?.charAt(0).toUpperCase() || "?";

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

      {/* Avatar circular con inicial */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      {/* Nombre y Correo desde el JWT */}
      <Text style={styles.name}>{user?.nombre || "Usuario"}</Text>
      <Text style={styles.email}>{user?.email || "sin-correo@geoconnect.com"}</Text>

      {/* Tarjeta de Información de la Cuenta */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Datos de Cuenta</Text>
        <View style={styles.divider} />
        
        <Text style={styles.label}>ID de Usuario</Text>
        <Text style={styles.value}>{user?.sub || "N/A"}</Text>
        
        {/* ✨ Estadísticas reales del Frontend conectadas al Contexto y a la API */}
        <View style={{ marginTop: 20, flexDirection: "row", justifyContent: "space-between" }}>
          
          {/* SECCIÓN FAVORITOS (En tiempo real desde el Contexto) */}
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>❤️ Favoritos</Text>
            <Text style={styles.value}>
              {favoritos.length} {favoritos.length === 1 ? "lugar" : "lugares"}
            </Text>
          </View>

          {/* SECCIÓN COMENTARIOS (Sincronizado con base de datos de .NET) */}
          <View style={{ flex: 1, alignItems: "flex-end" }}>
            <Text style={[styles.label, { textAlign: "right" }]}>💬 Comentarios</Text>
            {loadingComentarios ? (
              <ActivityIndicator size="small" color="#3b82f6" style={{ marginTop: 2 }} />
            ) : (
              <Text style={styles.value}>
                {totalComentarios} {totalComentarios === 1 ? "publicado" : "publicados"}
              </Text>
            )}
          </View>

        </View>
      </View>

      {/* Botón de Cierre de Sesión */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 999,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
    display: "flex",
    justifyContent: "center",
  },
  avatarText: {
    color: "white",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
  },
  name: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
  email: {
    color: "#94a3b8",
    fontSize: 16,
    marginTop: 5,
    marginBottom: 35,
  },
  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    borderRadius: 22,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  cardTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 15,
  },
  label: {
    color: "#94a3b8",
    fontSize: 13,
    marginBottom: 4,
  },
  value: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  logoutButton: {
    width: "100%",
    backgroundColor: "#ef4444",
    height: 55,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#ef4444",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});