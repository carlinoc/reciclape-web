'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTh, 
  faTruck, 
  faExclamationCircle, 
  faUsers, 
  faCog 
} from '@fortawesome/free-solid-svg-icons';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface NavRailItem {
  id: string;
  label: string;
  icon: IconDefinition;
}

export interface NavRailProps {
  activeItem: string;
  onItemClick: (itemId: string) => void;
}

const NAV_ITEMS: NavRailItem[] = [
  { id: 'dashboard', label: 'Dashboar', icon: faTh },
  { id: 'camiones', label: 'Camiones', icon: faTruck },
  { id: 'incidencias', label: 'Incidenc', icon: faExclamationCircle },
  { id: 'vecinos', label: 'Vecinos', icon: faUsers },
  { id: 'configuracion', label: 'Configur', icon: faCog },
];

export const NavRail: React.FC<NavRailProps> = ({ activeItem, onItemClick }) => {
  return (
    <nav
      style={{
        width: '94px',
        minWidth: '94px',
        height: '100vh',
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid #E0E0E0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '16px',
        paddingBottom: '16px',
        gap: '4px',
        flexShrink: 0,
      }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = activeItem === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onItemClick(item.id)}
            style={{
              width: '72px',
              minHeight: '72px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              padding: '8px',
              backgroundColor: isActive ? '#E8F5E9' : 'transparent',
              color: isActive ? '#00A65A' : '#5F6368',
              borderRadius: '16px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              fontSize: '11px',
              fontWeight: isActive ? '500' : '400',
              fontFamily: 'Roboto, sans-serif',
              lineHeight: '16px',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.backgroundColor = '#F5F5F5';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.backgroundColor = 'transparent';
              }
            }}
          >
            <FontAwesomeIcon 
              icon={item.icon} 
              style={{ 
                width: '24px', 
                height: '24px',
                fontSize: '24px',
              }} 
            />
            <span style={{ 
              fontSize: '11px', 
              lineHeight: '14px',
              textAlign: 'center',
              wordBreak: 'break-word',
            }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};