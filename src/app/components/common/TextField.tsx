'use client';

import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

export interface TextFieldProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';
  icon?: IconDefinition;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  fullWidth?: boolean;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helperText?: string;
  maxLength?: number;
  className?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  type = 'text',
  icon,
  placeholder,
  value,
  onChange,
  onBlur,
  fullWidth = false,
  disabled = false,
  required = false,
  error,
  helperText,
  maxLength,
  className = '',
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [internalValue, setInternalValue] = useState('');

  const currentValue = value !== undefined ? value : internalValue;
  const hasValue = currentValue.length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalValue(e.target.value);
    }
    onChange?.(e);
  };

  const inputType = type === 'password' && showPassword ? 'text' : type;

  // ==========================================
  // ESTILOS ACTUALIZADOS
  // ==========================================

  // Estilos del contenedor
  const containerStyles: React.CSSProperties = {
    position: 'relative',
    width: fullWidth ? '100%' : 'auto',
    marginBottom: helperText || error ? '24px' : 0,
  };

  // Estilos del input - CORREGIDO
  const inputStyles: React.CSSProperties = {
    width: '100%',
    height: '56px',
    padding: '0 16px',
    // ✅ FIX: Padding correcto cuando hay ícono
    paddingLeft: icon ? '52px' : '16px', // 52px = 16px (padding) + 20px (ícono) + 16px (espacio)
    paddingRight: type === 'password' ? '52px' : '16px',
    backgroundColor: '#F5F5F5',
    border: `1px solid ${
      error
        ? '#BA1A1A'
        : isFocused
        ? '#00A65A'
        : '#E0E0E0'
    }`,
    borderRadius: '8px',
    fontSize: '16px',
    color: '#1A1C1A',
    outline: 'none',
    transition: 'all 0.2s ease',
    fontFamily: 'Roboto, sans-serif',
  };

  // Estilos del label - CORREGIDO
  const labelStyles: React.CSSProperties = {
    position: 'absolute',
    // ✅ FIX: Label alineado con el texto cuando hay ícono
    left: icon ? '52px' : '16px',
    top: isFocused || hasValue ? '2px' : '50%',
    transform: isFocused || hasValue ? 'translateY(0)' : 'translateY(-50%)',
    fontSize: isFocused || hasValue ? '12px' : '16px',
    color: error
      ? '#BA1A1A'
      : isFocused
      ? '#00A65A'
      : '#5F6368',
    opacity: isFocused || hasValue ? 1 : 0.6,
    transition: 'all 0.2s ease',
    pointerEvents: 'none',
    backgroundColor: '#F5F5F5',
    padding: '0 4px',
  };

  // Estilos del ícono - CORREGIDO
  const iconStyles: React.CSSProperties = {
    position: 'absolute',
    left: '16px', // Mantener ícono a 16px del borde
    top: '50%',
    transform: 'translateY(-50%)',
    color: isFocused ? '#00A65A' : '#5F6368',
    opacity: 0.6,
    pointerEvents: 'none',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  // Estilos del toggle password
  const togglePasswordStyles: React.CSSProperties = {
    position: 'absolute',
    right: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    color: '#5F6368',
    opacity: 0.6,
    transition: 'opacity 0.2s ease',
    width: '20px',
    height: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <div style={containerStyles} className={className}>
      {/* Label flotante */}
      <label htmlFor={label} style={labelStyles}>
        {label}
        {required && ' *'}
      </label>

      {/* Ícono izquierdo */}
      {icon && (
        <div style={iconStyles}>
          <FontAwesomeIcon icon={icon} style={{ width: '20px', height: '20px' }} />
        </div>
      )}

      {/* Input */}
      <input
        id={label}
        type={inputType}
        placeholder={isFocused ? placeholder : ''}
        value={currentValue}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          onBlur?.(e);
        }}
        disabled={disabled}
        required={required}
        maxLength={maxLength}
        style={inputStyles}
      />

      {/* Toggle password visibility */}
      {type === 'password' && (
        <div
          style={togglePasswordStyles}
          onClick={() => setShowPassword(!showPassword)}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.6';
          }}
        >
          <FontAwesomeIcon 
            icon={showPassword ? faEyeSlash : faEye} 
            style={{ width: '20px', height: '20px' }} 
          />
        </div>
      )}

      {/* Helper text o error */}
      {(helperText || error) && (
        <p
          style={{
            fontSize: '12px',
            color: error ? '#BA1A1A' : '#5F6368',
            opacity: error ? 1 : 0.6,
            marginTop: '4px',
            marginLeft: '16px',
          }}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
};