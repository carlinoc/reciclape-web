'use client';

import React, { useState } from 'react';
import { Button } from '../../components/common/Button';
import { DetailCard } from '../../components/dashboard/DetailCard';
import { 
  faPlus, 
  faUser, 
  faMapMarkerAlt, 
  faFileImport, 
  faFileExport, 
  faDatabase 
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { UserModal } from './components/UserModal';
import { ZoneModal } from '../../components/dashboard/ZoneModal';

// ==========================================
// INTERFACES
// ==========================================
interface User {
  id: string;
  name: string;
  role: string;
  status: 'Activo' | 'Inactivo';
}

interface Zone {
  id: string;
  name: string;
  color: string;
}

export default function ConfiguracionPage() {
  // ==========================================
  // STATE
  // ==========================================
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Admin Principal', role: 'Administrador', status: 'Activo' },
    { id: '2', name: 'Supervisor Zona Norte', role: 'Supervisor', status: 'Activo' },
    { id: '3', name: 'Operador CAM-001', role: 'Operador', status: 'Activo' },
    { id: '4', name: 'Analista de Datos', role: 'Analista', status: 'Activo' },
  ]);

  const [zones, setZones] = useState<Zone[]>([
    { id: '1', name: 'Zona Norte', color: '#2196F3' },
    { id: '2', name: 'Zona Sur', color: '#4CAF50' },
    { id: '3', name: 'Zona Este', color: '#FF9800' },
    { id: '4', name: 'Zona Oeste', color: '#9C27B0' },
    { id: '5', name: 'Zona Centro', color: '#F44336' },
  ]);

  const [showUserModal, setShowUserModal] = useState(false);
  const [showZoneModal, setShowZoneModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);

  // ==========================================
  // HANDLERS - USUARIOS
  // ==========================================
  const handleAddUser = () => {
    setSelectedUser(null);
    setShowUserModal(true);
  };

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const handleSaveUser = (userData: Partial<User>) => {
    if (selectedUser) {
      // Editar usuario existente
      setUsers(users.map(u => u.id === selectedUser.id ? { ...u, ...userData } : u));
    } else {
      // Crear nuevo usuario
      const newUser: User = {
        id: String(Date.now()),
        name: userData.name || '',
        role: userData.role || '',
        status: 'Activo',
      };
      setUsers([...users, newUser]);
    }
    setShowUserModal(false);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  // ==========================================
  // HANDLERS - ZONAS
  // ==========================================
  const handleEditZone = (zone: Zone) => {
    setSelectedZone(zone);
    setShowZoneModal(true);
  };

  const handleSaveZone = (zoneData: Partial<Zone>) => {
    if (selectedZone) {
      setZones(zones.map(z => z.id === selectedZone.id ? { ...z, ...zoneData } : z));
    }
    setShowZoneModal(false);
  };

  // ==========================================
  // HANDLERS - EXPORTACIÓN
  // ==========================================
  const handleExportRoutes = () => {
    alert('Exportando datos de rutas...');
  };

  const handleExportReports = () => {
    alert('Exportando reportes mensuales...');
  };

  const handleBackup = () => {
    alert('Creando respaldo de configuración...');
  };

  const handleImportRoutes = () => {
    alert('Importando datos de rutas...');
  };

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Configuración del Sistema</h2>

      <div style={styles.grid}>
        {/* ========== USUARIOS DEL SISTEMA ========== */}
        <DetailCard
          title="Usuarios del sistema"
          action={
            <Button variant="outlined" icon={faPlus} onClick={handleAddUser}>
              Agregar
            </Button>
          }
        >
          <div style={styles.userList}>
            {users.map((user) => (
              <div key={user.id} style={styles.userItem}>
                <div style={styles.userIcon}>
                  <FontAwesomeIcon icon={faUser} style={{ width: '20px', height: '20px' }} />
                </div>
                <div style={styles.userInfo}>
                  <p style={styles.userName}>{user.name}</p>
                  <p style={styles.userRole}>{user.role} • {user.status}</p>
                </div>
                <div style={styles.userActions}>
                  <button style={styles.actionBtn} onClick={() => handleEditUser(user)}>
                    Editar
                  </button>
                  <button 
                    style={{...styles.actionBtn, color: '#BA1A1A'}} 
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </DetailCard>

        {/* ========== AJUSTES DE ZONAS ========== */}
        <DetailCard title="Ajustes de zonas">
          <div style={styles.zoneList}>
            {zones.map((zone) => (
              <div key={zone.id} style={styles.zoneItem}>
                <div style={styles.zoneIcon}>
                  <FontAwesomeIcon 
                    icon={faMapMarkerAlt} 
                    style={{ width: '18px', height: '18px', color: zone.color }} 
                  />
                </div>
                <p style={styles.zoneName}>{zone.name}</p>
                <button 
                  style={styles.editBtn} 
                  onClick={() => handleEditZone(zone)}
                >
                  Editar
                </button>
              </div>
            ))}
          </div>
        </DetailCard>

        {/* ========== IMPORTACIÓN/EXPORTACIÓN ========== */}
        <DetailCard title="Importación/Exportación">
          <div style={styles.exportActions}>
            <Button 
              variant="outlined" 
              icon={faFileImport} 
              fullWidth 
              onClick={handleImportRoutes}
            >
              Importar datos de rutas
            </Button>
            <Button 
              variant="outlined" 
              icon={faFileExport} 
              fullWidth 
              onClick={handleExportReports}
            >
              Exportar reportes mensuales
            </Button>
            <Button 
              variant="outlined" 
              icon={faDatabase} 
              fullWidth 
              onClick={handleBackup}
            >
              Respaldar configuración
            </Button>
          </div>
        </DetailCard>
      </div>

      {/* ========== MODALES ========== */}
      {/* {showUserModal && (
        <UserModal
          user={selectedUser}
          onClose={() => setShowUserModal(false)}
          onSave={handleSaveUser}
        />
      )} */}

      {showZoneModal && selectedZone && (
        <ZoneModal
          zone={selectedZone}
          onClose={() => setShowZoneModal(false)}
          onSave={handleSaveZone}
        />
      )}
    </div>
  );
}

// ==========================================
// STYLES
// ==========================================
const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '24px',
  },

  title: {
    fontSize: '24px',
    fontWeight: '500',
    color: '#1A1C1A',
    marginBottom: '24px',
    fontFamily: 'Roboto, sans-serif',
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
  },

  // USUARIOS
  userList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  userItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    backgroundColor: '#F5F5F5',
    borderRadius: '8px',
  },

  userIcon: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0E0E0',
    borderRadius: '50%',
    color: '#5F6368',
    flexShrink: 0,
  },

  userInfo: {
    flex: 1,
  },

  userName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#1A1C1A',
    margin: 0,
    fontFamily: 'Roboto, sans-serif',
  },

  userRole: {
    fontSize: '12px',
    color: '#5F6368',
    margin: 0,
    marginTop: '4px',
    fontFamily: 'Roboto, sans-serif',
  },

  userActions: {
    display: 'flex',
    gap: '8px',
  },

  actionBtn: {
    fontSize: '14px',
    color: '#00A65A',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'Roboto, sans-serif',
    fontWeight: '500',
  },

  // ZONAS
  zoneList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  zoneItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    backgroundColor: '#F5F5F5',
    borderRadius: '8px',
  },

  zoneIcon: {
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },

  zoneName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#1A1C1A',
    flex: 1,
    margin: 0,
    fontFamily: 'Roboto, sans-serif',
  },

  editBtn: {
    fontSize: '14px',
    color: '#00A65A',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'Roboto, sans-serif',
    fontWeight: '500',
  },

  // EXPORTACIÓN
  exportActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
};