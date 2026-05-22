import React from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker as NativeMarker } from 'react-native-maps';

// 🚀 PASO 13 — Ahora recibe 'userLocation' (tu posición) y 'destino' (el lugar de la BD)
export default function MapaUI({ userLocation, destino }: any) {
    return (
        <MapView
            style={styles.map}
            // 🚀 PASO 14 — Centramos el mapa inicialmente en la ubicación del usuario
            initialRegion={{
                latitude: userLocation.latitude,
                longitude: userLocation.longitude,
                latitudeDelta: 0.05, // Un delta un poquito más alto para que alcancen a verse ambos puntos
                longitudeDelta: 0.05,
            }}
            showsUserLocation={true}
        >
            {/* 🚀 PASO 15 — Marcador de la ubicación actual del usuario */}
            <NativeMarker
                coordinate={{
                    latitude: userLocation.latitude,
                    longitude: userLocation.longitude,
                }}
                title="Estás aquí"
                pinColor="blue" // Azul para el usuario
            />

            {/* 🚀 PASO 16 — Marcador del destino turístico cargado desde el Backend */}
            <NativeMarker
                coordinate={{
                    latitude: destino.latitude,
                    longitude: destino.longitude,
                }}
                title="Destino turístico"
                pinColor="red" // Rojo para el lugar
            />
        </MapView>
    );
}

const styles = StyleSheet.create({
    map: { width: '100%', height: '100%' }
});