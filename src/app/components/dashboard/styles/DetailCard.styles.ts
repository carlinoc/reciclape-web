import { CSSProperties } from 'react';

/**
 * Estilos para DetailCard
 * Card de información detallada con título y contenido
 * 
 * @path web/src/components/dashboard/styles/DetailCard.styles.ts
 */
export const styles: Record<string, CSSProperties> = {
  // ==========================================
  // CONTAINER
  // ==========================================
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
  },

  // ==========================================
  // HEADER
  // ==========================================
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '20px',
  },

  title: {
    fontSize: '18px',
    fontWeight: '500',
    color: '#1A1C1A',
    fontFamily: 'Roboto, sans-serif',
    margin: 0,
  },

  action: {
    display: 'flex',
    alignItems: 'center',
  },

  // ==========================================
  // CONTENT
  // ==========================================
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
};