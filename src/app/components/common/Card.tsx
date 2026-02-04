'use client';

import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'elevated' | 'filled' | 'outlined';
  padding?: 'none' | 'small' | 'medium' | 'large';
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'elevated',
  padding = 'medium',
  onClick,
  className = '',
  style = {},
}) => {
  const isClickable = !!onClick;

  // Padding por tamaño
  const paddingValues: Record<string, string> = {
    none: '0',
    small: 'var(--md-sys-spacing-3)',
    medium: 'var(--md-sys-spacing-4)',
    large: 'var(--md-sys-spacing-6)',
  };

  // Estilos por variante
  const variantStyles: Record<string, React.CSSProperties> = {
    elevated: {
      backgroundColor: 'var(--md-sys-color-surface-container)',
      boxShadow: 'var(--md-sys-elevation-1)',
      border: 'none',
    },
    filled: {
      backgroundColor: 'var(--md-sys-color-surface-container-high)',
      boxShadow: 'none',
      border: 'none',
    },
    outlined: {
      backgroundColor: 'var(--md-sys-color-surface)',
      boxShadow: 'none',
      border: '1px solid var(--md-sys-color-outline)',
    },
  };

  const cardStyles: React.CSSProperties = {
    ...variantStyles[variant],
    borderRadius: 'var(--md-sys-shape-corner-large)',
    padding: paddingValues[padding],
    cursor: isClickable ? 'pointer' : 'default',
    transition: 'all 0.2s ease',
    ...style,
  };

  return (
    <div
      onClick={onClick}
      className={`md3-card ${className}`}
      style={cardStyles}
      onMouseEnter={(e) => {
        if (isClickable && variant === 'elevated') {
          e.currentTarget.style.boxShadow = 'var(--md-sys-elevation-2)';
        }
      }}
      onMouseLeave={(e) => {
        if (isClickable && variant === 'elevated') {
          e.currentTarget.style.boxShadow = 'var(--md-sys-elevation-1)';
        }
      }}
    >
      {children}
    </div>
  );
};