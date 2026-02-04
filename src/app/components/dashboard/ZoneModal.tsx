'use client';

import React, { useState } from 'react';
import { Button } from '../../components/common/Button';
import { TextField } from '../../components/common/TextField';
import { faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';

interface Zone {
  id: string;
  name: string;
  color: string;
}

interface ZoneModalProps {
  zone: Zone;
  onClose: () => void;
  onSave: (zoneData: Partial<Zone>) => void;
}

const COLORS = [
  { value: '#2196F3', label: 'Azul' },
  { value: '#4CAF50', label: 'Verde' },
  { value: '#FF9800', label: 'Naranja' },
  { value: '#9C27B0', label: 'Morado' },
  { value: '#F44336', label: 'Rojo' },
  { value: '#00BCD4', label: 'Cian' },
  { value: '#FFC107', label: 'Amarillo' },
];

export const ZoneModal: React.FC<ZoneModalProps> = ({ zone, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: zone.name,
    color: zone.color,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3 style={styles.title}>Editar Zona</h3>

        <form onSubmit={handleSubmit} style={styles.form}>
          <TextField
            label="Nombre de la zona"
            icon={faMapMarkerAlt}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            fullWidth
          />

          <div style={styles.colorSection}>
            <label style={styles.colorLabel}>Color de identificación</label>
            <div style={styles.colorGrid}>
              {COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  style={{
                    ...styles.colorOption,
                    backgroundColor: color.value,
                    border: formData.color === color.value ? '3px solid #1A1C1A' : '2px solid #E0E0E0',
                  }}
                  onClick={() => setFormData({ ...formData, color: color.value })}
                  title={color.label}
                />
              ))}
            </div>
          </div>

          <div style={styles.actions}>
            <Button variant="text" onClick={onClose}>
              Cancelar
            </Button>
            <Button variant="filled" type="submit">
              Guardar Cambios
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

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
    maxWidth: '450px',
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
    gap: '24px',
  },

  colorSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  colorLabel: {
    fontSize: '12px',
    color: '#5F6368',
    fontFamily: 'Roboto, sans-serif',
  },

  colorGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '12px',
  },

  colorOption: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },

  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '8px',
  },
};