'use client';

import React from 'react';
import { styles } from './styles/DataTable.styles';

export interface DataTableColumn {
  key: string;
  header: string;
  width?: string;
}

export interface DataTableProps {
  columns: DataTableColumn[];
  data: Record<string, any>[];
  onRowClick?: (row: Record<string, any>, index: number) => void;
}

export const DataTable: React.FC<DataTableProps> = ({
  columns,
  data,
  onRowClick,
}) => {
  return (
    <div style={styles.container}>
      {/* Table Header */}
      <div style={styles.headerRow}>
        {columns.map((column) => (
          <div
            key={column.key}
            style={{
              ...styles.headerCell,
              width: column.width || 'auto',
            }}
          >
            {column.header}
          </div>
        ))}
      </div>

      {/* Table Body */}
      <div style={styles.body}>
        {data.length === 0 ? (
          <div style={styles.emptyState}>
            <p style={styles.emptyStateText}>No hay datos disponibles</p>
          </div>
        ) : (
          data.map((row, index) => (
            <div
              key={index}
              style={styles.row}
              onClick={() => onRowClick?.(row, index)}
              onMouseEnter={(e) => {
                if (onRowClick) {
                  e.currentTarget.style.backgroundColor = '#F5F5F5';
                  e.currentTarget.style.cursor = 'pointer';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
              }}
            >
              {columns.map((column) => (
                <div
                  key={column.key}
                  style={{
                    ...styles.cell,
                    width: column.width || 'auto',
                  }}
                >
                  {row[column.key]}
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
};