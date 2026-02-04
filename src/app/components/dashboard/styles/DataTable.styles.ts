import { CSSProperties } from 'react';

/**
 * Estilos para DataTable
 * Tabla de datos reutilizable con diseño MD3
 * 
 * @path web/src/components/dashboard/styles/DataTable.styles.ts
 */
export const styles: Record<string, CSSProperties> = {
  // ==========================================
  // CONTAINER
  // ==========================================
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
  },

  // ==========================================
  // HEADER
  // ==========================================
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: '16px 24px',
    borderBottom: '1px solid #E0E0E0',
  },

  headerCell: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#1A1C1A',
    fontFamily: 'Roboto, sans-serif',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  // ==========================================
  // BODY
  // ==========================================
  body: {
    display: 'flex',
    flexDirection: 'column',
  },

  row: {
    display: 'flex',
    alignItems: 'center',
    padding: '20px 24px',
    borderBottom: '1px solid #F0F0F0',
    backgroundColor: '#FFFFFF',
    transition: 'background-color 0.2s ease',
  },

  cell: {
    fontSize: '14px',
    color: '#1A1C1A',
    fontFamily: 'Roboto, sans-serif',
    display: 'flex',
    alignItems: 'center',
  },

  // ==========================================
  // EMPTY STATE
  // ==========================================
  emptyState: {
    padding: '48px 24px',
    textAlign: 'center',
  },

  emptyStateText: {
    fontSize: '14px',
    color: '#9CA3AF',
    fontFamily: 'Roboto, sans-serif',
  },
};