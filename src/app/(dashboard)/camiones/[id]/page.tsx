'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { faArrowLeft, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { Button } from '../../../components/common/Button';
import { DetailCard } from '../../..//components/dashboard/DetailCard';
import { ProgressBar } from '../../..//components/dashboard/ProgressBar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import dynamic from 'next/dynamic';

// Importación dinámica: desactiva el Server Side Rendering para este componente
const LiveMap = dynamic(
  () => import('../../../components/maps/LiveMap').then((mod) => mod.LiveMap),
  { 
    ssr: false,
    loading: () => (
      <div style={{ 
        height: '100%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#F8F9FA' 
      }}>
        Cargando Mapa...
      </div>
    )
  }
);

interface TruckDetail {
  truckId: string;
  plate: string;
  zona: string;
  conductor: string;
  estado: 'En operación' | 'Inactivo';
  actualizado: string;
  capacidad: string;
  progreso: number;
  ubicacion: string;
  tiempoUbicacion: string;
}

const API_URL = 'http://localhost:3000';

async function getTruckById(id: string): Promise<TruckDetail> {
  const response = await fetch(`${API_URL}/trucks/${id}`);
  if (!response.ok) throw new Error('Error al obtener el detalle del camión');
  
  const data = await response.json();
  console.log('Datos recibidos:', data);  // Aquí transformamos los datos ANTES de que lleguen al componente
  return {
    truckId: data.id,
    plate: data.licensePlate,
    conductor: data.operatorProfiles?.user 
      ? `${data.operatorProfiles.user.name} ${data.operatorProfiles.user.lastName}`
      : 'Sin asignar',
    zona: data.zone?.name || 'S/N',
    estado: data.isActive ? 'En operación' : 'Inactivo',
    capacidad: data.truckType?.capacity || '12 toneladas',
    progreso: 65,
    ubicacion: 'Cargando GPS...',
    tiempoUbicacion: 'Ahora',
    actualizado: 'Reciente'
  };
}


export default function TruckDetailPage() {
  const router = useRouter();
  const params = useParams();
  const truckId = params.id as string;

  const [truck, setTruck] = useState<TruckDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  async function fetchTruckDetail() {
    try {
      setLoading(true);
      setError(null);

      const data = await getTruckById(truckId);
      setTruck(data);
    } catch (err: any) {
      setError(err.message || 'Error al cargar los detalles del camión');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTruckDetail();
  }, []);

  // 1. Pantalla de Carga
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Cargando detalles...</div>;
  }

  // 2. Pantalla de Error o No Encontrado
  if (error || !truck) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', gap: '16px' }}>
        <p style={{ fontSize: '18px', color: '#5F6368', fontFamily: 'Roboto, sans-serif' }}>
          Camión no encontrado o error de servidor
        </p>
        <Button variant="outlined" onClick={() => router.push('/camiones')}>
          Volver a la lista
        </Button>
      </div>
    );
  }

  // 3. Pantalla de Detalles
  return (
    <div style={{ maxWidth: '100%', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <Button variant="text" icon={faArrowLeft} onClick={() => router.back()}>
          Volver
        </Button>
        <h2 style={{ fontSize: '24px', fontWeight: '500', margin: 0 }}>Camion: {truck.plate}</h2>
      </div>

      {/* Grid Principal: Izquierda (Info + Estado) | Derecha (Mapa) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr',
        gap: '24px',
        alignItems: 'start',
      }}>
        
        {/* COLUMNA IZQUIERDA: Información + Estado */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Información del vehículo */}
          <DetailCard title="Información del vehículo">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px',
            }}>
              <div>
                <p style={{ fontSize: '12px', color: '#5F6368', marginBottom: '4px' }}>Placa</p>
                <p style={{ fontSize: '16px', fontWeight: '500' }}>{truck.plate}</p>
              </div>
              <div>
                <p style={{ fontSize: '12px', color: '#5F6368', marginBottom: '4px' }}>Conductor</p>
                <p style={{ fontSize: '16px', fontWeight: '500' }}>{truck.conductor}</p>
              </div>
              <div>
                <p style={{ fontSize: '12px', color: '#5F6368', marginBottom: '4px' }}>Zona asignada</p>
                <p style={{ fontSize: '16px', fontWeight: '500' }}>{truck.zona}</p>
              </div>
              <div>
                <p style={{ fontSize: '12px', color: '#5F6368', marginBottom: '4px' }}>Capacidad</p>
                <p style={{ fontSize: '16px', fontWeight: '500' }}>{truck.capacidad}</p>
              </div>
            </div>
          </DetailCard>

          {/* Estado actual */}
          <DetailCard title="Estado actual">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{
                padding: '20px',
                textAlign: 'center',
                backgroundColor: '#E8F5E9',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}>
                <FontAwesomeIcon icon={faCheckCircle} style={{ fontSize: '28px', color: '#00A65A' }} />
                <p style={{ fontSize: '16px', fontWeight: '500', color: '#00A65A', margin: 0 }}>A tiempo</p>
              </div>

              <ProgressBar label="Progreso de ruta" percentage={truck.progreso} color="#00A65A" />

              <div>
                <p style={{ fontSize: '12px', color: '#5F6368', marginBottom: '4px' }}>Última ubicación</p>
                <p style={{ fontSize: '14px', fontWeight: '500', margin: 0 }}>{truck.ubicacion}</p>
                <p style={{ fontSize: '12px', color: '#5F6368', margin: 0 }}>{truck.tiempoUbicacion}</p>
              </div>
            </div>
          </DetailCard>
        </div>

        {/* COLUMNA DERECHA: El Mapa */}
        <div style={{
          height: '100%',
          minHeight: '500px', // Altura mínima para que el mapa se vea bien
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          overflow: 'hidden',
          position: 'relative',
          border: '1px solid #E0E0E0'
        }}>
          {/* Componente de Mapa */}
          <div style={{
            height: '100%',
            minHeight: '500px',
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
            overflow: 'hidden',
            border: '1px solid #E0E0E0'
          }}>
            {/* Pasamos el truckId para filtrar el mapa */}
            <LiveMap targetTruckId={truck.truckId} />
          </div>
        </div>

      </div>
    </div>
  );
}