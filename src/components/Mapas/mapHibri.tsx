import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import * as Location from 'expo-location';

// 🚀 Ruta para salir de 'app/' e ir a la carpeta 'components'
import MapaUI from '../../components/Mapas/MapaUI'; 

// 🚀 PASO 11 — Ahora el componente recibe la prop 'destino' que viene desde la base de datos (.NET)
export default function HybridMap({ destino }: any) {
    const [location, setLocation] = useState<any>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                setErrorMsg("Permiso de ubicación denegado.");
                return;
            }
            let loc = await Location.getCurrentPositionAsync({});
            setLocation(loc.coords);
        })();
    }, []);

    if (errorMsg) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
        );
    }

    if (!location) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#3b82f6" />
                <Text style={styles.loadingText}>Obteniendo ubicación...</Text>
            </View>
        );
    }

    // 🚀 PASO 12 — Le pasamos a MapaUI tanto la ubicación real del usuario como el destino turístico
    return (
        <View style={styles.mapContainer}>
            <MapaUI
                userLocation={location}
                destino={destino}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0f172a',
        minHeight: 200,
    },
    errorText: { color: '#ef4444', fontSize: 16 },
    loadingText: { color: 'white', marginTop: 10, fontSize: 16 },
    mapContainer: {
        width: '100%',
        height: 300, 
        overflow: 'hidden',
        borderRadius: 15,
        backgroundColor: '#1e293b',
        marginBottom: 20 // Espaciado extra inferior antes del botón de comentarios
    }
});