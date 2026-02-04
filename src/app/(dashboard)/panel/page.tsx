'use client';

import React, { useState } from 'react';
import { 
  faExclamationCircle, 
  faTruck, 
  faCheckCircle, 
  faUsers 
} from '@fortawesome/free-solid-svg-icons';
import { Chip } from '../../components/common/Chip';
import { KPICard } from '../../components/dashboard/KPICard';

export default function DashboardPage() {
  const [timeFilter, setTimeFilter] = useState<'hoy' | 'ayer' | '7dias'>('hoy');

  // Mock data
  const priorityIncidentsCount = 3;
  const hasHighPriorityIncidents = true;

  return (
    <div style={{ 
      backgroundColor: '#F7F9F9',
      minHeight: '100%',
      padding: '0',
    }}>
      {/* Título principal */}
      <div style={{ marginBottom: '24px' }}>
        <h2
          style={{
            fontSize: '20px',
            fontWeight: '500',
            color: '#1A1C1A',
            marginBottom: '16px',
            fontFamily: 'Roboto, sans-serif',
          }}
        >
          Estado Operativo
        </h2>

        {/* KPI Cards Grid */}
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}>
          <KPICard
            title="Incidencias activas"
            value={priorityIncidentsCount.toString()}
            chipLabel={hasHighPriorityIncidents ? 'Prioridad Alta' : 'Normal'}
            chipVariant={hasHighPriorityIncidents ? 'critical' : 'success'}
            status={hasHighPriorityIncidents ? 'critical' : 'success'}
            icon={faExclamationCircle}
          />

          <KPICard
            title="Camiones en operación"
            value="12 / 15"
            chipLabel="80% operativo"
            chipVariant="success"
            status="success"
            icon={faTruck}
          />

          <KPICard
            title="Rutas completadas hoy"
            value="86%"
            chipLabel="24 de 28 rutas"
            chipVariant="success"
            status="success"
            icon={faCheckCircle}
          />

          <KPICard
            title="Vecinos registrados"
            value="24"
            subtitle="+3 desde ayer"
            status="neutral"
            icon={faUsers}
          />
        </div>
      </div>

      {/* Sección de información adicional */}
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '24px',
        marginBottom: '24px',
      }}>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: '500',
                color: '#1A1C1A',
                fontFamily: 'Roboto, sans-serif',
                margin: 0,
              }}
            >
              Incidencias Prioritarias
            </h3>
            <span style={{
              fontSize: '14px',
              color: '#5F6368',
              fontFamily: 'Roboto, sans-serif',
            }}>
              Tiempo real
            </span>
          </div>
          <p style={{ color: '#5F6368', fontSize: '14px' }}>Componente PriorityIncidentList en desarrollo...</p>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
        >
          <h3
            style={{
              fontSize: '18px',
              fontWeight: '500',
              color: '#1A1C1A',
              marginBottom: '16px',
              fontFamily: 'Roboto, sans-serif',
            }}
          >
            Panel Operativo
          </h3>
          <p style={{ color: '#5F6368', fontSize: '14px' }}>Componente OperationalPanel en desarrollo...</p>
        </div>
      </div>

      {/* Rutas del día */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h3
            style={{
              fontSize: '18px',
              fontWeight: '500',
              color: '#1A1C1A',
              fontFamily: 'Roboto, sans-serif',
              margin: 0,
            }}
          >
            Rutas del Día
          </h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Chip 
              label="Hoy" 
              selected={timeFilter === 'hoy'}
              onClick={() => setTimeFilter('hoy')}
            />
            <Chip 
              label="Ayer" 
              selected={timeFilter === 'ayer'}
              onClick={() => setTimeFilter('ayer')}
            />
            <Chip 
              label="Últimos 7 días" 
              selected={timeFilter === '7dias'}
              onClick={() => setTimeFilter('7dias')}
            />
          </div>
        </div>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
        >
          <p style={{ color: '#5F6368', fontSize: '14px' }}>Componente RoutesDayTable en desarrollo...</p>
        </div>
      </div>

      {/* Gráficos */}
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px',
      }}>
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
        >
          <h4
            style={{
              fontSize: '16px',
              fontWeight: '500',
              color: '#1A1C1A',
              marginBottom: '16px',
              fontFamily: 'Roboto, sans-serif',
            }}
          >
            Incidencias por Día (Última Semana)
          </h4>
          <p style={{ color: '#5F6368', fontSize: '14px' }}>Gráfico BarChart en desarrollo...</p>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
          }}
        >
          <h4
            style={{
              fontSize: '16px',
              fontWeight: '500',
              color: '#1A1C1A',
              marginBottom: '16px',
              fontFamily: 'Roboto, sans-serif',
            }}
          >
            % de Cumplimiento por Jornada
          </h4>
          <p style={{ color: '#5F6368', fontSize: '14px' }}>Gráfico LineChart en desarrollo...</p>
        </div>
      </div>
    </div>
  );
}