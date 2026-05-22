import React, { useEffect, useState } from "react"; // 🔥 Modificado con ganchos de estado
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../src/context/AuthContext"; 
import LugarCard from "../../src/components/LugarCard";
import { getLugaresPopulares, LugarMapa } from "../../src/services/lugarService"; // 🔥 Importación del servicio de la API lista

export default function Home() {
  const router = useRouter();
  const { logout, user } = useAuth(); 

  // 🔥 Estados para almacenar los lugares reales de la BD y manejar el Spinner de carga
  const [lugares, setLugares] = useState<LugarMapa[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Hook para disparar la petición automática al abrir la pantalla
  useEffect(() => {
    cargarLugares();
  }, []);

  // 🔥 Función asíncrona para consumir el endpoint del Backend
  const cargarLugares = async () => {
    try {
     const data = await getLugaresPopulares();
      setLugares(data); // Guardamos la lista real en el estado
    } catch (error) {
      console.log("ERROR LUGARES:", error);
    } finally {
      setLoading(false); // Apagamos el loader pase lo que pase
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a", padding: 20, paddingTop: 40 }}>
      
      {/* HEADER */}
      <View style={{ 
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: 10 
      }}>
        <Text style={{
          color: "white",
          fontSize: 26,
          fontWeight: "bold",
        }}>
          ¡Hola, <Text style={{ fontWeight: "900", color: "#3b82f6" }}>{user?.nombre || "Usuario"}</Text>! 👋
        </Text>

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
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 14 }}>
            Salir
          </Text>
        </TouchableOpacity>
      </View>

      {/* Subtítulo de la sección */}
      <Text style={{ color: "#94a3b8", fontSize: 16, marginBottom: 20 }}>
        Descubre lugares turísticos 🌍
      </Text>

      {/* ⏳ MIDDLEWARE VISUAL: Mientras descarga los datos de la base de datos de .NET */}
      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color="#3b82f6" />
        </View>
      ) : (
        /* 📜 LISTA DE LUGARES REALES */
        <FlatList
          data={lugares}
          keyExtractor={(item) => item.idLugar.toString()} // 🔥 Modificado a idLugar según la BD
          renderItem={({ item }) => <LugarCard lugar={item} />} // Ojo: Verifica que tu LugarCard use item.idLugar por dentro
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

    </View>
  );
}