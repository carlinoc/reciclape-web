import { CSSProperties } from 'react';

/**
 * Estilos para KPICard
 * Tarjeta de indicadores clave de rendimiento (KPI)
 * 
 * @path web/src/components/dashboard/styles/KPICard.styles.ts
 */
export const styles: Record<string, CSSProperties> = {
  // ==========================================
  // CARD CONTAINER
  // ==========================================
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
    transition: 'all 0.2s ease',
  },

  cardWithBorder: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '20px',
    border: '2px solid #BA1A1A',
    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
    transition: 'all 0.2s ease',
  },

  // ==========================================
  // CONTENT
  // ==========================================
  content: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  textSection: {
    flex: 1,
  },

  // ==========================================
  // TEXT STYLES
  // ==========================================
  title: {
    fontSize: '14px',
    color: '#5F6368',
    marginBottom: '8px',
    fontFamily: 'Roboto, sans-serif',
  },

  value: {
    fontSize: '36px',
    fontWeight: '400',
    color: '#1A1C1A',
    marginBottom: '12px',
    fontFamily: 'Roboto, sans-serif',
    lineHeight: '1',
  },

  subtitle: {
    fontSize: '14px',
    color: '#5F6368',
    fontFamily: 'Roboto, sans-serif',
    marginTop: '8px',
  },

  // ==========================================
  // ICON
  // ==========================================
  iconContainer: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  icon: {
    fontSize: '20px',
  },
};