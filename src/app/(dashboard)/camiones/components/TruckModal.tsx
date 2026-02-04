'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '../../../components/common/Button';
import { TextField } from '../../../components/common/TextField';
import { faTruck, faMapMarkerAlt, faQrcode, faSave } from '@fortawesome/free-solid-svg-icons';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// ==========================================
// TYPES
// ==========================================
interface TruckType {
  id: string;
  type: string;
}

interface Zone {
  id: string;
  name: string;
}

interface Device {
  id: string;
  brand: string;
  model: string;
  serie: string;
}

interface Operator {
  id: string;
  name: string;
  lastName: string;
}

interface TruckModalProps {
  onClose: () => void;
  onSuccess: () => void;
  municipalityId: string;
}

// ==========================================
// COMPONENT
// ==========================================
export const TruckModal: React.FC<TruckModalProps> = ({ onClose, onSuccess, municipalityId }) => {
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [truckTypes, setTruckTypes] = useState<TruckType[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [devices, setDevices] = useState<Device[]>([]);
  const [operators, setOperators] = useState<Operator[]>([]);
  
  const [formData, setFormData] = useState({
    licensePlate: '',
    truckTypeId: '',
    zoneId: '',
    deviceId: '',
    qrCode: '',
    operatorId: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // ==========================================
  // LOAD DATA
  // ==========================================
  useEffect(() => {
    loadFormData();
  }, []);

  async function loadFormData() {
    setLoadingData(true);
    try {
      const [typesRes, zonesRes, devicesRes, operatorsRes] = await Promise.all([
        // 1. Obtener los datos de los tipos de camión
        fetch(`${API_URL}/truck-type`),
        // 2. Obtener las zonas asociadas al municipio
        fetch(`${API_URL}/zones?municipalityId=${municipalityId}`),
        // 3. Obtener los dispositivos asociados al municipio
        fetch(`${API_URL}/devices?municipalityId=${municipalityId}`),
        // 4. Obtener los operadores asociados al municipio
        fetch(`${API_URL}/operators?municipalityId=${municipalityId}`),
      ]);

      if (typesRes.ok) {
        const types = await typesRes.json();
        console.log('Tipos de camión:', types);
        setTruckTypes(types);
      }

      if (zonesRes.ok) {
        const zonesData = await zonesRes.json();
        console.log('Zonas:', zonesData);
        setZones(zonesData);
      }

      if (devicesRes.ok) {
        const devicesData = await devicesRes.json();
        console.log('Dispositivos:', devicesData);
        setDevices(devicesData);
      }

      if (operatorsRes.ok) {
        const operatorsData = await operatorsRes.json();
        console.log('Operadores disponibles:', operatorsData);
        setOperators(operatorsData);
      } else {
        console.error('Error al cargar operadores:', operatorsRes.status);
      }
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoadingData(false);
    }
  }

  // ==========================================
  // VALIDATION
  // ==========================================
  function validate(): boolean {
    const newErrors: Record<string, string> = {};

    if (!formData.licensePlate.trim()) {
      newErrors.licensePlate = 'La placa es requerida';
    } else if (!/^[A-Z]{3}-\d{3}$/.test(formData.licensePlate)) {
      newErrors.licensePlate = 'Formato: ABC-123';
    }

    if (!formData.truckTypeId) {
      newErrors.truckTypeId = 'Selecciona un tipo de camión';
    }

    if (!formData.zoneId) {
      newErrors.zoneId = 'Selecciona una zona';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ==========================================
  // HANDLERS
  // ==========================================
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/trucks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          licensePlate: formData.licensePlate.toUpperCase(),
          truckTypeId: formData.truckTypeId,
          zoneId: formData.zoneId,
          deviceId: formData.deviceId || undefined,
          qrCode: formData.qrCode || `QR-${formData.licensePlate}`,
          isActive: true,
          municipalityId: municipalityId,
          operatorId: formData.operatorId || undefined,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Error al registrar');
      }

      onSuccess();
      onClose();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={styles.title}>Registrar Nuevo Camión</h3>

        {loadingData ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              margin: '0 auto 16px',
              border: '4px solid #00A65A',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }} />
            <p style={{ color: '#5F6368', fontSize: '14px' }}> Cargando Datos...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Placa */}
            <TextField
              label="Placa del vehículo *"
              icon={faTruck}
              value={formData.licensePlate}
              onChange={(e) => {
                setFormData({ ...formData, licensePlate: e.target.value.toUpperCase() });
                setErrors({ ...errors, licensePlate: '' });
              }}
              placeholder="ABC-123"
              maxLength={7}
              error={errors.licensePlate}
              fullWidth
            />

            {/* Tipo de Camión */}
            <div style={styles.selectContainer}>
              <label style={styles.selectLabel}>Tipo de camión *</label>
              <select
                style={{
                  ...styles.select,
                  borderColor: errors.truckTypeId ? '#BA1A1A' : '#E0E0E0',
                }}
                value={formData.truckTypeId}
                onChange={(e) => {
                  setFormData({ ...formData, truckTypeId: e.target.value });
                  setErrors({ ...errors, truckTypeId: '' });
                }}
              >
                <option value="">Seleccionar tipo</option>
                {truckTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.type}
                  </option>
                ))}
              </select>
              {errors.truckTypeId && (
                <p style={styles.errorText}>{errors.truckTypeId}</p>
              )}
            </div>

            {/* Zona */}
            <div style={styles.selectContainer}>
              <label style={styles.selectLabel}>Zona asignada *</label>
              <select
                style={{
                  ...styles.select,
                  borderColor: errors.zoneId ? '#BA1A1A' : '#E0E0E0',
                }}
                value={formData.zoneId}
                onChange={(e) => {
                  setFormData({ ...formData, zoneId: e.target.value });
                  setErrors({ ...errors, zoneId: '' });
                }}
              >
                <option value="">Seleccionar zona</option>
                {zones.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.name}
                  </option>
                ))}
              </select>
              {errors.zoneId && (
                <p style={styles.errorText}>{errors.zoneId}</p>
              )}
            </div>

            {/* Conductor */}
            <div style={styles.selectContainer}>
              <label style={styles.selectLabel}>
                Conductor (Opcional) 
                {operators.length === 0 && (
                  <span style={{ marginLeft: '8px', color: '#BA1A1A', fontSize: '11px' }}>
                    - No hay conductores disponibles
                  </span>
                )}
              </label>
              <select
                style={styles.select}
                value={formData.operatorId}
                onChange={(e) => setFormData({ ...formData, operatorId: e.target.value })}
                disabled={operators.length === 0}
              >
                <option value="">Sin conductor asignado</option>
                {operators.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.name} {op.lastName}
                  </option>
                ))}
              </select>
            </div>

            {/* Dispositivo GPS (Opcional) */}
            <div style={styles.selectContainer}>
              <label style={styles.selectLabel}>Dispositivo GPS (Opcional)</label>
              <select
                style={styles.select}
                value={formData.deviceId}
                onChange={(e) => setFormData({ ...formData, deviceId: e.target.value })}
              >
                <option value="">Sin dispositivo</option>
                {devices.map((device) => (
                  <option key={device.id} value={device.id}>
                    {device.brand} {device.model} - {device.serie}
                  </option>
                ))}
              </select>
            </div>

            {/* Código QR (Opcional) */}
            <TextField
              label="Código QR (Opcional)"
              icon={faQrcode}
              value={formData.qrCode}
              onChange={(e) => setFormData({ ...formData, qrCode: e.target.value })}
              placeholder="Se generará automáticamente"
              fullWidth
            />

            {/* Actions */}
            <div style={styles.actions}>
              <Button variant="text" onClick={onClose} disabled={loading} className='mr-4'>
                Cancelar
              </Button>
              <Button variant="filled" type="submit" disabled={loading} icon={faSave} className="rounded-lg px-8 py-6">
                {loading ? 'Registrando...' : 'Registrar Camión'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

// ==========================================
// STYLES
// ==========================================
const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },

  modal: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '24px',
    width: '90%',
    maxWidth: '500px',
    maxHeight: '90vh',
    overflowY: 'auto',
  },

  title: {
    fontSize: '20px',
    fontWeight: '500',
    color: '#1A1C1A',
    marginBottom: '24px',
    fontFamily: 'Roboto, sans-serif',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },

  selectContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },

  selectLabel: {
    fontSize: '12px',
    color: '#5F6368',
    fontFamily: 'Roboto, sans-serif',
  },

  select: {
    height: '56px',
    padding: '0 16px',
    backgroundColor: '#F5F5F5',
    border: '1px solid #E0E0E0',
    borderRadius: '8px',
    fontSize: '16px',
    color: '#1A1C1A',
    fontFamily: 'Roboto, sans-serif',
    cursor: 'pointer',
  },

  errorText: {
    fontSize: '12px',
    color: '#BA1A1A',
    marginTop: '4px',
    fontFamily: 'Roboto, sans-serif',
  },

  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '8px',
  },
};