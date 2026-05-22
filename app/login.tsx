import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Animated, StyleSheet, Dimensions, Alert } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { useRouter } from "expo-router";
import { login as loginService } from "../src/services/authService"; // 🛠️ Renombrado para evitar colisiones
import { useAuth } from "../src/context/AuthContext";

const { width } = Dimensions.get("window");

export default function Index() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  // Contexto y Estados del Login
  const { login: saveLogin } = useAuth(); // Esta es la función que guarda el token en el contexto global
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = React.useRef(new Animated.Value(1)).current;
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    const timer = setTimeout(() => {
      // Animación combinada: desvanecimiento y ligero aumento de tamaño
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        })
      ]).start(() => setLoading(false));
    }, 2500); // 2.5 segundos para que se aprecie bien el avión

    return () => clearTimeout(timer);
  }, []);

  // Función para manejar el inicio de sesión
  const handleLogin = async () => {
    try {
      if (!correo || !contrasena) {
        Alert.alert(
          "Campos requeridos",
          "Debes completar todos los campos"
        );
        return;
      }

      setIsLoading(true);

      // 🛠️ Llamamos al servicio renombrado pasando las credenciales
      const response = await loginService({
        correo,
        contrasena,
      });

      // Guardar token globalmente en el contexto (disparará tu nueva lógica con decodeToken)
      await saveLogin(response.token);

      Alert.alert(
        "Bienvenido",
        response.mensaje || "Inicio de sesión exitoso"
      );

      router.replace("/home");

    } catch (error: any) {
      Alert.alert(
        "Error",
        error?.mensaje || "No se pudo iniciar sesión"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
      
      {/* PANTALLA DE ENTRADA (SPLASH) */}
      {loading && (
        <Animated.View style={[
          styles.splashOverlay, 
          { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
        ]}>
          <Image
            source={require("../assets/images/airplane.gif")}
            style={styles.splashAirplane}
            resizeMode="contain"
          />
          <Text style={styles.splashText}>GeoConnect</Text>
          <View style={styles.loaderLine} />
        </Animated.View>
      )}

      <View style={{ flex: 1, justifyContent: "center" }}>
        
        {/* CONTENEDOR DEL LOGIN */}
        <View style={styles.loginCard}>
          
          {/* VIDEO COMO FONDO */}
          <Video
            source={require("../assets/images/world2.mp4")}
            resizeMode={ResizeMode.COVER}
            shouldPlay
            isLooping
            isMuted
            style={StyleSheet.absoluteFill}
          />
          
          {/* Overlay oscuro degradado para mejorar contraste */}
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(7, 11, 20, 0.6)' }]} />

          {/* CONTENIDO DEL FORMULARIO */}
          <View style={{ padding: 25 }}>
            
            {/* HEADER ESTÉTICO */}
            <View style={styles.headerContainer}>
              <View style={{ flex: 1 }}>
                <Text style={styles.welcomeText}>Bienvenido a</Text>
                <Text style={styles.brandText}>GeoConnect</Text>
              </View>
              <Image
                source={require("../assets/images/earth.gif")}
                style={styles.earthGif}
              />
            </View>

            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Correo electrónico"
                placeholderTextColor="#64748b"
                style={styles.input}
                value={correo}
                onChangeText={setCorreo}
                autoCapitalize="none"
                keyboardType="email-address"
              />
              <TextInput
                placeholder="Contraseña"
                placeholderTextColor="#64748b"
                secureTextEntry
                style={styles.input}
                value={contrasena}
                onChangeText={setContrasena}
              />
            </View>

            <TouchableOpacity 
              activeOpacity={0.8} 
              style={styles.buttonPrimary} 
              onPress={handleLogin}
              disabled={isLoading} // Evita múltiples clics mientras carga
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Ingresando..." : "Iniciar sesión"}
              </Text>
            </TouchableOpacity>

            {/* 🛠️ Corregido el envoltorio de llaves del botón secundario para evitar bugs visuales */}
            <TouchableOpacity 
              activeOpacity={0.7} 
              style={styles.buttonSecondary} 
              onPress={() => router.push("/crear-cuenta")}
            >
              <Text style={[styles.buttonText, { color: "#3b82f6" }]}>
                Crear una cuenta
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  splashOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0f172a",
    zIndex: 99,
    justifyContent: "center",
    alignItems: "center",
  },
  splashAirplane: {
    width: 200,
    height: 200,
    marginBottom: 10,
  },
  splashText: {
    color: "white",
    fontSize: 36,
    fontWeight: "900",
    letterSpacing: 5,
    textTransform: "uppercase",
  },
  loaderLine: {
    width: 50,
    height: 3,
    backgroundColor: "#3b82f6",
    marginTop: 15,
    borderRadius: 10,
  },
  loginCard: {
    marginHorizontal: 20,
    borderRadius: 30,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 35,
  },
  welcomeText: {
    fontSize: 16,
    color: "#94a3b8",
    fontWeight: "400",
    letterSpacing: 1,
  },
  brandText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
  },
  earthGif: {
    width: 65,
    height: 65,
    borderRadius: 50,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
  },
  inputContainer: {
    marginBottom: 10,
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 20,
    marginBottom: 15,
    borderRadius: 15,
    color: "white",
    backgroundColor: "rgba(30, 41, 59, 0.5)",
    fontSize: 16,
  },
  buttonPrimary: {
    backgroundColor: "#3b82f6",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  buttonSecondary: {
    height: 55,
    borderWidth: 1,
    borderColor: "#3b82f6",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    backgroundColor: "#1e293b", // Cambiado a un tono oscuro para mantener la estética cyberpunk/oscura de la app
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
  },
});