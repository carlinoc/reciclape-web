'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'filled' | 'outlined' | 'text';
  icon?: IconDefinition; // ✅ Cambio: IconDefinition de FontAwesome
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'filled',
  icon,
  iconPosition = 'left',
  fullWidth = false,
  disabled = false,
  type = 'button',
  onClick,
  className = '',
}) => {
  const hasCustomRadius = className.includes('rounded');
  const hasCustomPadding = className.includes('p-') || className.includes('px-') || className.includes('py-');
  const hasCustomHeight = className.includes('h-');

  // Estilos base MD3
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.50rem',
    height: hasCustomHeight ? undefined : '48px',
    paddingLeft: hasCustomPadding ? undefined : 'var(--md-sys-spacing-5)',
    paddingRight: hasCustomPadding ? undefined : 'var(--md-sys-spacing-5)',
    borderRadius: hasCustomRadius ? undefined : 'var(--md-sys-shape-corner-small)',
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.1px',
    fontFamily: 'Roboto, sans-serif',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    transition: 'all 0.2s ease',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.38 : 1,
  };

  // Estilos por variante
  const variantStyles: Record<string, React.CSSProperties> = {
    filled: {
      backgroundColor: 'var(--md-sys-color-primary)',
      color: 'var(--md-sys-color-on-primary)',
      boxShadow: 'var(--md-sys-elevation-1)',
    },
    outlined: {
      backgroundColor: 'transparent',
      color: 'var(--md-sys-color-primary)',
      border: '1px solid var(--md-sys-color-outline)',
    },
    text: {
      backgroundColor: 'transparent',
      color: 'var(--md-sys-color-primary)',
      paddingLeft: 'var(--md-sys-spacing-3)',
      paddingRight: 'var(--md-sys-spacing-3)',
    },
  };

  const combinedStyles = {
    ...baseStyles,
    ...variantStyles[variant],
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`md3-button inline-flex items-center justify-center gap-4 ${className}`}
      style={combinedStyles}
      onMouseEnter={(e) => {
        if (!disabled) {
          if (variant === 'filled') {
            e.currentTarget.style.boxShadow = 'var(--md-sys-elevation-2)';
          }
          e.currentTarget.style.opacity = '0.9';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          if (variant === 'filled') {
            e.currentTarget.style.boxShadow = 'var(--md-sys-elevation-1)';
          }
          e.currentTarget.style.opacity = '1';
        }
      }}
    >
      {icon && iconPosition === 'left' && (
        <FontAwesomeIcon icon={icon} style={{ width: '20px', height: '20px' }} />
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <FontAwesomeIcon icon={icon} style={{ width: '20px', height: '20px' }} />
      )}
    </button>
  );
};