'use client';

import React from 'react';
import { styles } from './styles/DetailCard.styles';

export interface DetailCardProps {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}

export const DetailCard: React.FC<DetailCardProps> = ({
  title,
  children,
  action,
}) => {
  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h3 style={styles.title}>{title}</h3>
        {action && <div style={styles.action}>{action}</div>}
      </div>

      {/* Content */}
      <div style={styles.content}>
        {children}
      </div>
    </div>
  );
};