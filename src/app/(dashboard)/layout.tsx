'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AppBar } from '../components/layout/AppBar';
import { NavRail } from '../components/layout/NavRail';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Extraer el nombre de la ruta activa
  const getActiveNav = () => {
    if (pathname.includes('/panel')) return 'dashboard';
    if (pathname.includes('/camiones')) return 'camiones';
    if (pathname.includes('/incidencias')) return 'incidencias';
    if (pathname.includes('/vecinos')) return 'vecinos';
    if (pathname.includes('/configuracion')) return 'configuracion';
    return 'dashboard';
  };

  const [activeNav, setActiveNav] = useState(getActiveNav());

  // Sincronizar activeNav con la URL
  useEffect(() => {
    setActiveNav(getActiveNav());
  }, [pathname]);

  const handleNavClick = (itemId: string) => {
    setActiveNav(itemId);
    
    // Mapeo de rutas
    const routes: Record<string, string> = {
      dashboard: '/panel',
      camiones: '/camiones',
      incidencias: '/incidencias',
      vecinos: '/vecinos',
      configuracion: '/configuracion',
    };

    router.push(routes[itemId]);
  };

  return (
    <div 
      className="flex h-screen overflow-hidden" 
      style={{ backgroundColor: 'var(--md-sys-color-surface)' }}
    >
      {/* Navigation Rail */}
      <NavRail activeItem={activeNav} onItemClick={handleNavClick} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppBar title="Recicla.pe Admin" />
        
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}