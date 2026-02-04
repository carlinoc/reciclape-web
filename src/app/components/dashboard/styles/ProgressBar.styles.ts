import { CSSProperties } from 'react';

/**
 * Estilos para ProgressBar
 * Barra de progreso con label y porcentaje
 * 
 * @path web/src/components/dashboard/styles/ProgressBar.styles.ts
 */
export const styles: Record<string, CSSProperties> = {
  // ==========================================
  // CONTAINER
  // ==========================================
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },

  // ==========================================
  // LABEL
  // ==========================================
  label: {
    fontSize: '12px',
    color: '#5F6368',
    fontFamily: 'Roboto, sans-serif',
    margin: 0,
  },

  // ==========================================
  // TRACK (FONDO)
  // ==========================================
  track: {
    width: '100%',
    backgroundColor: '#E0E0E0',
    borderRadius: '999px',
    overflow: 'hidden',
  },

  // ==========================================
  // FILL (PROGRESO)
  // ==========================================
  fill: {
    height: '100%',
    borderRadius: '999px',
    transition: 'width 0.3s ease',
  },

  // ==========================================
  // PERCENTAGE
  // ==========================================
  percentage: {
    fontSize: '12px',
    color: '#1A1C1A',
    fontFamily: 'Roboto, sans-serif',
    margin: 0,
  },
};