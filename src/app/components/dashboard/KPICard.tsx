'use client';

import React from 'react';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Chip } from '../../components/common/Chip';
import { styles } from './styles/KPICard.styles';

export interface KPICardProps {
  title: string;
  value: string;
  chipLabel?: string;
  chipVariant?: 'success' | 'error' | 'warning' | 'info' | 'critical';
  subtitle?: string;
  icon?: IconDefinition;
  status?: 'success' | 'warning' | 'critical' | 'neutral';
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  chipLabel,
  chipVariant,
  subtitle,
  icon,
  status = 'neutral',
}) => {
  const hasBorder = status === 'critical';

  return (
    <div style={hasBorder ? styles.cardWithBorder : styles.card}>
      <div style={styles.content}>
        <div style={styles.textSection}>
          <p style={styles.title}>{title}</p>
          <h3 style={styles.value}>{value}</h3>
          {chipLabel && <Chip label={chipLabel} variant={chipVariant} />}
          {subtitle && <p style={styles.subtitle}>{subtitle}</p>}
        </div>

        {icon && (
          <div style={{
            ...styles.iconContainer,
            backgroundColor: status === 'critical' ? '#FFEBEE' :
                            status === 'success' ? '#E8F5E9' :
                            status === 'warning' ? '#FFF3E0' : '#E3F2FD',
          }}>
            <FontAwesomeIcon 
              icon={icon}
              style={{
                ...styles.icon,
                color: status === 'critical' ? '#BA1A1A' :
                       status === 'success' ? '#00A65A' :
                       status === 'warning' ? '#EF6C00' : '#1565C0',
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};