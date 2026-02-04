'use client';

import React from 'react';
import { styles } from './styles/ProgressBar.styles';

export interface ProgressBarProps {
  label?: string;
  percentage: number;
  showPercentage?: boolean;
  color?: string;
  height?: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  percentage,
  showPercentage = true,
  color = '#00A65A',
  height = 8,
}) => {
  return (
    <div style={styles.container}>
      {label && <p style={styles.label}>{label}</p>}
      
      <div style={{
        ...styles.track,
        height: `${height}px`,
      }}>
        <div
          style={{
            ...styles.fill,
            width: `${Math.min(100, Math.max(0, percentage))}%`,
            backgroundColor: color,
          }}
        />
      </div>

      {showPercentage && (
        <p style={styles.percentage}>
          {Math.round(percentage)}% completado
        </p>
      )}
    </div>
  );
};