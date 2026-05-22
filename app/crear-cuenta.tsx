import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, Animated, StyleSheet, Dimensions, Alert } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { useRouter } from "expo-router";
import { register } from "../src/services/authService";
import { RegisterRequest } from "../src/types/auth"; // 🔥 Importación del tipo agregada

const { width } = Dimensions.get("window");

export default function CrearCuenta() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  // 🔥 Estados exactos según la instrucción (sin apellido)
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = React.useRef(new Animated.Value(1)).current;
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  
  useEffect(() => {
    const timer = setTimeout(() => {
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
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // 🔥 FUNCIÓN REAL DE REGISTRO
  const handleRegister = async () => {
    try {
      if (!nombre || !correo || !contrasena) {
        Alert.alert(
          "Campos requeridos",
          "Completa toda la información"
        );
        return;
      }

      setIsLoading(true);

      // Aquí armamos el objeto con el tipo RegisterRequest implícito para la función
      const datosRegistro: RegisterRequest = {
        nombre,
        correo,
        contrasena,
      };

      const response = await register(datosRegistro);

      Alert.alert(
        "Cuenta creada",
        response.mensaje
      );

      router.replace("/login"); // 🔥 Redirección exacta a /login

    } catch (error: any) {
      Alert.alert(
        "Error",
        error?.mensaje || "No se pudo crear la cuenta"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <View style={{ flex: 1, justifyContent: "center" }}>
        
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
          
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(7, 11, 20, 0.6)' }]} />

          {/* CONTENIDO DEL FORMULARIO */}
          <View style={{ padding: 25 }}>
            
            {/* HEADER ESTÉTICO */}
            <View style={styles.headerContainer}>
              <View style={{ flex: 1 }}>
                <Text style={styles.welcomeText}>Únete a</Text>
                <Text style={styles.brandText}>GeoConnect</Text>
              </View>
              <Image
                source={require("../assets/images/earth.gif")}
                style={styles.earthGif}
              />
            </View>

            {/* 🔥 INPUTS REQUERIDOS */}
            <View style={styles.inputContainer}>
              {/* Input nombre encima del correo */}
              <TextInput
                placeholder="Nombre"
                placeholderTextColor="#64748b"
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
              />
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

            {/* 🔥 BOTÓN PRINCIPAL ADAPTADO */}
            <TouchableOpacity 
              activeOpacity={0.8} 
              style={styles.buttonPrimary} 
              onPress={handleRegister}
              disabled={isLoading}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Creando cuenta..." : "Crear cuenta"}
              </Text>
            </TouchableOpacity>

            {/* BOTÓN SECUNDARIO PARA VOLVER */}
            <TouchableOpacity 
              activeOpacity={0.7} 
              style={styles.buttonSecondary} 
              onPress={() => router.replace("/login")}
            >
              <Text style={[styles.buttonText, { color: "#3b82f6" }]}>
                ¿Ya tienes cuenta? Inicia sesión
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
      backgroundColor: "#1e293b"
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 0.5,
  },
});