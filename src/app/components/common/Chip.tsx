'use client';

import React from 'react';

export interface ChipProps {
  label: string;
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info' | 'critical';
  selected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'default',
  selected = false,
  onClick,
  disabled = false,
  className = '',
}) => {
  const isClickable = !!onClick && !disabled;

  // Colores exactos del Figma
  const variantColors: Record<string, { bg: string; text: string; bgSelected?: string }> = {
    default: {
      bg: '#F5F5F5',
      text: '#5F6368',
      bgSelected: '#1A1C1A',
    },
    success: {
      bg: '#E8F5E9',
      text: '#2E7D32',
    },
    error: {
      bg: '#FFEBEE',
      text: '#C62828',
    },
    warning: {
      bg: '#FFF3E0',
      text: '#EF6C00',
    },
    info: {
      bg: '#E3F2FD',
      text: '#1565C0',
    },
    critical: {
      bg: '#FFCDD2',
      text: '#B71C1C',
    },
  };

  const colors = variantColors[variant];

  const chipStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '32px',
    padding: '0 16px',
    backgroundColor: selected && colors.bgSelected ? colors.bgSelected : colors.bg,
    color: selected && colors.bgSelected ? '#FFFFFF' : colors.text,
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.1px',
    cursor: isClickable ? 'pointer' : 'default',
    transition: 'all 0.2s ease',
    border: 'none',
    opacity: disabled ? 0.5 : 1,
    whiteSpace: 'nowrap',
    fontFamily: 'Roboto, sans-serif',
  };

  const Component = isClickable ? 'button' : 'div';

  return (
    <Component
      onClick={isClickable ? onClick : undefined}
      disabled={disabled}
      className={`md3-chip ${className}`}
      style={chipStyles}
      onMouseEnter={(e) => {
        if (isClickable && !selected) {
          (e.currentTarget as HTMLElement).style.opacity = '0.85';
        }
      }}
      onMouseLeave={(e) => {
        if (isClickable) {
          (e.currentTarget as HTMLElement).style.opacity = '1';
        }
      }}
    >
      {label}
    </Component>
  );
};