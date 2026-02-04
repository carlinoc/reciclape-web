'use client';

import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faSearch, faFilter, faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import { Button } from '../../components/common/Button';
import { TextField } from '../../components/common/TextField';
import { Chip } from '../../components/common/Chip';
import { DataTable } from '../../components/dashboard/DataTable';
import { TruckModal } from './components/TruckModal';
import { useRouter } from 'next/navigation';

// ==========================================
// TYPES
// ==========================================
interface TruckWithDriver {
  id: string;
  licensePlate: string;
  truckType: {
    type: string;
  },
  zone: {
    name: string;
    color: string;
  };
  operatorProfiles: {
    personnelRole: string;
    user:{
      name: string;
      lastName: string;
    }
  }
  isActive: boolean;
  createdAt: string;
  qrCode?: string;
}

// ==========================================
// API SERVICE
// ==========================================
const API_URL = 'http://localhost:3000'; 

async function getTrucksByMunicipality(municipalityId: string): Promise<TruckWithDriver[]> {
  const response = await fetch(`${API_URL}/trucks/municipality/${municipalityId}`);
  if (!response.ok) throw new Error('Error al obtener los camiones de la municipalidad');
  return response.json();
}
// ==========================================
// UTILS
// ==========================================
function getRelativeTime(date: string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Justo ahora';
  if (diffMins < 60) return `Hace ${diffMins} min`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `Hace ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
  
  const diffDays = Math.floor(diffHours / 24);
  return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
}

function getStatusVariant(status: string): 'success' | 'error' | 'info' | 'warning' {
  switch (status) {
    case 'En operación':
      return 'success';
    case 'Retrasado':
      return 'error';
    case 'A tiempo':
      return 'info';
    case 'Inactivo':
      return 'warning';
    default:
      return 'info';
  }
}

// ==========================================
// COMPONENT
// ==========================================
export default function CamionesPage() {
  const [trucks, setTrucks] = useState<TruckWithDriver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  const [municipalityId, setMunicipalityId] = useState<string>("");

  // useEffect para cargar el ID del storage
  useEffect(() => {
    const rawId = localStorage.getItem('municipalityId');
    if (rawId) {
      try {
        const cleanId = rawId.startsWith('"') ? JSON.parse(rawId) : rawId;
        setMunicipalityId(cleanId);
      } catch (e) {
        setMunicipalityId(rawId);
      }
    }
  }, []);

  // useEffect para cargar camiones cuando el ID esté listo
  useEffect(() => {
    if (municipalityId !== "") {
      loadTrucks();
    }
  }, [municipalityId]);

  async function loadTrucks() {
    try {
      setLoading(true);
      setError(null);

      // NO PINTA EL ID DE LA MUNICIPALIDAD
      console.log('Municipality ID:', municipalityId);
      // 3. Llamar al nuevo endpoint
      const data = await getTrucksByMunicipality(municipalityId);
      console.log('DATA:', data);
      setTrucks(data);
      
    } catch (err: any) {
      setError(err.message || 'Error al cargar los camiones.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }
  // ==========================================
  // HANDLERS
  // ==========================================
  const handleRegisterTruck = () => {
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  const handleModalSuccess = () => {
    loadTrucks(); // Recargar lista
  };

  const handleFilterClick = () => {
    console.log('Abrir filtros');
    // TODO: Implementar modal de filtros
  };

  const handleRowClick = (row: any) => {
    if (row.id) {
      router.push(`/camiones/${row.id}`);
    } else {
      console.error("No se encontró el ID en esta fila");
    }
  };

  const handleEdit = (truck: TruckWithDriver, e: React.MouseEvent) => {
    e.stopPropagation(); // Evitar que se active el click de la fila
    console.log('Editar camión:', truck);
    // TODO: Abrir modal de edición
    alert(`Editar camión ${truck.licensePlate}`);
  };

  const handleDelete = async (truck: TruckWithDriver, e: React.MouseEvent) => {
    e.stopPropagation(); // Evitar que se active el click de la fila
    
    if (!confirm(`¿Estás seguro de eliminar el camión ${truck.licensePlate}?`)) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/trucks/${truck.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Error al eliminar camión');
      }

      alert('Camión eliminado exitosamente');
      loadTrucks(); // Recargar lista
    } catch (error: any) {
      alert(error.message);
    }
  };

  // ==========================================
  // FILTERING
  // ==========================================
  const filteredTrucks = trucks.filter((truck) => {
    const query = searchQuery.toLowerCase();
    const fullName = `${truck.operatorProfiles?.user?.name || ''} ${truck.operatorProfiles?.user?.lastName || ''}`.toLowerCase();
    
    return (
      truck.licensePlate.toLowerCase().includes(query) ||
      fullName.includes(query) ||
      truck.zone.name.toLowerCase().includes(query)
    );
  });

  // ==========================================
  // RENDER - LOADING
  // ==========================================
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '400px',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '48px',
            height: '48px',
            margin: '0 auto 16px',
            border: '4px solid #00A65A',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
          }} />
          <p style={{ fontSize: '14px', color: '#5F6368' }}>
            Cargando Camiones...
          </p>
        </div>
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  // ==========================================
  // RENDER - ERROR
  // ==========================================
  if (error) {
    return (
      <div style={{
        backgroundColor: '#FFEBEE',
        borderRadius: '16px',
        padding: '24px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '16px', color: '#BA1A1A', marginBottom: '16px' }}>
          {error}
        </p>
        <Button variant="outlined" onClick={loadTrucks}>
          Reintentar
        </Button>
      </div>
    );
  }

  // ==========================================
  // RENDER - MAIN
  // ==========================================
  return (
    <div style={{ maxWidth: '100%', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        marginBottom: '24px',
      }}>
        <h2 style={{
          fontSize: '24px',
          fontWeight: '500',
          color: '#1A1C1A',
          fontFamily: 'Roboto, sans-serif',
          margin: 0,
        }}>
          Gestión de Camiones
        </h2>
        <Button 
          variant="filled" 
          icon={faPlus}
          onClick={handleRegisterTruck}
          className="rounded-lg px-8 py-6" // Ajusta para el borde a md, lg, xl o 2xl
        >
          Registrar Camión
        </Button>
      </div>

      {/* Search and Filter */}
      <div style={{ 
        display: 'flex', 
        gap: '12px',
        marginBottom: '24px',
      }}>
        <div style={{ flex: 1 }}>
          <TextField
            label="Buscar camión"
            type="search"
            icon={faSearch}
            placeholder="Buscar por placa, conductor o zona..."
            value={searchQuery}
            // onChange={(e) => setSearchQuery(e.target.value)}
            fullWidth
          />
        </div>
        <Button 
          variant="outlined" 
          icon={faFilter}
          onClick={handleFilterClick}
        >
          Filtros
        </Button>
      </div>

      {/* Table */}
      <DataTable
        columns={[
          { key: 'camion', header: 'Camión', width: '12%' },
          { key: 'zona', header: 'Zona', width: '12%' },
          { key: 'type', header: 'Tipo', width: '10%' },
          { key: 'conductor', header: 'Conductor', width: '20%' },
          { key: 'estado', header: 'Estado', width: '15%' },
          { key: 'actualizado', header: 'Última actualización', width: '18%' },
          { key: 'acciones', header: 'Acciones', width: '13%' },
        ]}
        data={filteredTrucks.map((truck) => ({
          id: truck.id,
          camion: truck.licensePlate,
          zona: truck.zone?.name || 'No definido',
          type: truck.truckType?.type || 'No definido',
          conductor: truck.operatorProfiles?.user?.name && truck.operatorProfiles?.user?.lastName
            ? `${truck.operatorProfiles?.user?.name} ${truck.operatorProfiles?.user?.lastName}`
            : 'Sin conductor asignado',
          estado: (
            <Chip
              label={truck.licensePlate === 'ABC-123' ? 'En operación' : 'Inactivo'}
              variant={truck.licensePlate === 'ABC-123' ? 'success' : 'error'}
            />
            // <Chip
            //   label={truck.licensePlate==='ABC-123' ? 'En operación' : 'Inactivo'}
            //   variant={getStatusVariant(truck.licensePlate==='ABC-123' ? 'success' : 'error')}
            // />
          ),
          actualizado: getRelativeTime(truck.createdAt),
          acciones: (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={(e) => handleEdit(truck, e)}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#E3F2FD',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#1565C0',
                  fontSize: '13px',
                  fontWeight: '500',
                  fontFamily: 'Roboto, sans-serif',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#BBDEFB'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#E3F2FD'}
              >
                <FontAwesomeIcon icon={faEdit} style={{ width: '14px', height: '14px' }} />
                Editar
              </button>
              <button
                onClick={(e) => handleDelete(truck, e)}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#FFEBEE',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#C62828',
                  fontSize: '13px',
                  fontWeight: '500',
                  fontFamily: 'Roboto, sans-serif',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FFCDD2'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFEBEE'}
              >
                <FontAwesomeIcon icon={faTrash} style={{ width: '14px', height: '14px' }} />
                Eliminar
              </button>
            </div>
          ),
        }))}
        onRowClick={handleRowClick}
      />

      {/* Empty State cuando no hay resultados */}
      {filteredTrucks.length === 0 && searchQuery && (
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          padding: '48px 24px',
          textAlign: 'center',
          marginTop: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
        }}>
          <p style={{
            fontSize: '16px',
            color: '#5F6368',
            fontFamily: 'Roboto, sans-serif',
            marginBottom: '8px',
          }}>
            No se encontraron resultados para "{searchQuery}"
          </p>
          <p style={{
            fontSize: '14px',
            color: '#9CA3AF',
            fontFamily: 'Roboto, sans-serif',
          }}>
            Intenta con otro término de búsqueda
          </p>
        </div>
      )}

      {/* Empty State cuando no hay camiones */}
      {trucks.length === 0 && !searchQuery && (
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          padding: '48px 24px',
          textAlign: 'center',
          marginTop: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
        }}>
          <p style={{
            fontSize: '16px',
            color: '#5F6368',
            fontFamily: 'Roboto, sans-serif',
            marginBottom: '8px',
          }}>
            No hay camiones registrados
          </p>
          <p style={{
            fontSize: '14px',
            color: '#9CA3AF',
            fontFamily: 'Roboto, sans-serif',
            marginBottom: '16px',
          }}>
            Registra tu primer camión para comenzar
          </p>
          <Button variant="filled" icon={faPlus} onClick={handleRegisterTruck}>
            Registrar camión
          </Button>
        </div>
      )}

      {/* Modal de Registro */}
      {showModal && (
        <TruckModal
          onClose={handleModalClose}
          onSuccess={handleModalSuccess}
          municipalityId={municipalityId}
        />
      )}
    </div>
  );
}