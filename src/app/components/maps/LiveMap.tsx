'use client';

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { io } from 'socket.io-client';

interface LiveMapProps {
  targetTruckId: string;
}

export const LiveMap = ({ targetTruckId }: LiveMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: any }>({});
  // Nuevo estado para ver el estado de la conexión
  const [connectionStatus, setConnectionStatus] = useState({ 
    text: 'Conectando al servidor...', 
    online: false 
  });

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // 1. Inicializar Mapa
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([-13.530082, -71.937350], 18);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(mapRef.current);
    }

    const truckIcon = L.icon({
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/10740/10740605.png',
      iconSize: [45, 45],
      iconAnchor: [22, 22],
      popupAnchor: [0, -20]
    });

    // 2. Conectar Socket
    const socket = io('http://localhost:3000/trucks');

    socket.on('connect', () => {
      setConnectionStatus({ text: 'Conectado: Recibiendo señales GPS', online: true });
    });

    socket.on('disconnect', () => {
      setConnectionStatus({ text: 'Desconectado del servidor', online: false });
    });

    socket.on('positionUpdate', (data) => {
      // 1. Extraemos los datos exactos según tu JSON
      const { truckId, latitude, longitude, speed, plate } = data;
      
      // 2. LOG de verificación (Míralo en la consola F12)
      console.log("DEBUG Mapa:", {
        recibido: truckId,
        esperado: targetTruckId,
        match: String(truckId) === String(targetTruckId)
      });

      // 3. COMPARACIÓN ROBUSTA (Convertimos ambos a String por seguridad)
      if (String(truckId).trim() !== String(targetTruckId).trim()) {
        // Si no coinciden, no hacemos nada (es la señal de otro camión)
        return;
      }

      const newLatLng: [number, number] = [latitude, longitude];

      if (markersRef.current[truckId]) {
        const marker = markersRef.current[truckId];
        
        if (marker.animationId) cancelAnimationFrame(marker.animationId);

        // Si la velocidad es mínima, lo tratamos como detenido
        if (speed < 0.5) {
          marker.setLatLng(newLatLng);
        } else {
          // Pasamos la duración basada en tu frecuencia de envío (ej: 2000ms)
          animateMarker(marker, newLatLng);
        }

        // Formateamos la velocidad para que no salgan tantos decimales
        const speedDisplay = speed > 0.5 
          ? `${speed.toFixed(1)} km/h` 
          : '<b style="color:red">DETENIDO</b>';
          
        marker.setPopupContent(`<b>Placa:</b> ${plate}<br><b>Velocidad:</b> ${speedDisplay}`);
        
        // Centrar mapa suavemente
        mapRef.current?.panTo(newLatLng);
      } else {
        // CREAR MARCADOR SI NO EXISTE
        const newMarker = L.marker(newLatLng, { icon: truckIcon })
          .addTo(mapRef.current!)
          .bindPopup(`<b>Placa:</b> ${plate}`)
          .openPopup();
        
        markersRef.current[truckId] = newMarker;
        mapRef.current?.setView(newLatLng, 18);
      }
    });

    function animateMarker(marker: any, destLatLng: [number, number]) {
      const startLatLng = marker.getLatLng();
      const duration = 2000; 
      let start: number | null = null;

      function step(timestamp: number) {
        if (!start) start = timestamp;
        const progress = (timestamp - start) / duration;

        if (progress < 1) {
          const lat = startLatLng.lat + (destLatLng[0] - startLatLng.lat) * progress;
          const lng = startLatLng.lng + (destLatLng[1] - startLatLng.lng) * progress;
          marker.setLatLng([lat, lng]);
          marker.animationId = requestAnimationFrame(step);
        } else {
          marker.setLatLng(destLatLng);
        }
      }
      marker.animationId = requestAnimationFrame(step);
    }

    return () => {
      socket.disconnect();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [targetTruckId]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Indicador de Status Estilizado */}
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '50px',
        zIndex: 1000,
        backgroundColor: 'white',
        padding: '5px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        border: `1px solid ${connectionStatus.online ? '#4caf50' : '#f44336'}`
      }}>
        <div style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: connectionStatus.online ? '#4caf50' : '#f44336'
        }} />
        {connectionStatus.text}
      </div>

      <div 
        ref={mapContainerRef} 
        style={{ width: '100%', height: '100%', borderRadius: '16px' }} 
      />
    </div>
  );
};