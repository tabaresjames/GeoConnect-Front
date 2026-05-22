import React, { useEffect, useState } from 'react';

export default function MapaUI({ userLocation, destino }: any) {

    const [LeafletComponents, setLeafletComponents] = useState<any>(null);

    useEffect(() => {

        const loadLeaflet = async () => {

            const leaflet = await import('react-leaflet');

            setLeafletComponents({
                MapContainer: leaflet.MapContainer,
                TileLayer: leaflet.TileLayer,
                Marker: leaflet.Marker,
                Popup: leaflet.Popup,
            });

        };

        loadLeaflet();

    }, []);

    if (!LeafletComponents) {
        return null;
    }

    const {
        MapContainer,
        TileLayer,
        Marker,
        Popup
    } = LeafletComponents;

    return (
        <MapContainer
            center={[
                userLocation.latitude,
                userLocation.longitude
            ]}
            zoom={15}
            style={{
                width: '100%',
                height: '100%'
            }}
        >

            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Usuario */}
            <Marker
                position={[
                    userLocation.latitude,
                    userLocation.longitude
                ]}
            >
                <Popup>Tu ubicación</Popup>
            </Marker>

            {/* Destino */}
            <Marker
                position={[
                    destino.latitude,
                    destino.longitude
                ]}
            >
                <Popup>{destino.nombreLugar}</Popup>
            </Marker>

        </MapContainer>
    );
}