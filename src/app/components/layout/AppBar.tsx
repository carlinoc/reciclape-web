'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faUser } from '@fortawesome/free-solid-svg-icons';

export interface AppBarProps {
  title: string;
}

export const AppBar: React.FC<AppBarProps> = ({ title }) => {
  return (
    <header
      style={{
        height: '64px',
        minHeight: '64px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E0E0E0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: '24px',
        paddingRight: '24px',
        flexShrink: 0,
      }}
    >
      {/* Logo + Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            backgroundColor: '#00A65A',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span style={{ 
            color: '#FFFFFF', 
            fontSize: '20px', 
            fontWeight: '600',
            fontFamily: 'Roboto, sans-serif',
          }}>
            R
          </span>
        </div>
        <h1
          style={{
            fontSize: '20px',
            fontWeight: '500',
            color: '#1A1C1A',
            margin: 0,
            fontFamily: 'Roboto, sans-serif',
          }}
        >
          {title}
        </h1>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Notifications */}
        <button
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            transition: 'background-color 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F5F5F5';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <FontAwesomeIcon 
            icon={faBell} 
            style={{ 
              color: '#5F6368', 
              fontSize: '20px' 
            }} 
          />
          {/* Notification badge */}
          <span
            style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              width: '10px',
              height: '10px',
              backgroundColor: '#D32F2F',
              borderRadius: '50%',
              border: '2px solid #FFFFFF',
            }}
          />
        </button>

        {/* User profile */}
        <button
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: 'none',
            backgroundColor: '#E8F5E9',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#C8E6C9';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#E8F5E9';
          }}
        >
          <FontAwesomeIcon 
            icon={faUser} 
            style={{ 
              color: '#00A65A', 
              fontSize: '18px' 
            }} 
          />
        </button>
      </div>
    </header>
  );
};