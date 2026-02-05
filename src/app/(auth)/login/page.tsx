'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faLock, 
  faIdCard, 
  faCube,
  faBox 
} from '@fortawesome/free-solid-svg-icons';
import { Button } from '../../components/common/Button';
import { TextField } from '../../components/common/TextField';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

type LoginMethod = 'email' | 'dni';

export default function LoginPage() {
  const router = useRouter();
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('email');
  const [email, setEmail] = useState('');
  const [dni, setDni] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/admins/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          // Si el backend solo pide email, enviamos email incluso si usas DNI como login visual
          email: loginMethod === 'email' ? email : `${dni}@municipio.gob.pe`, // Ajusta según tu lógica de DNI
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error en la autenticación');
      }

      // Si el login es exitoso
      console.log('Login exitoso:', data);
      
      // Guardar token si tu API lo devuelve (ej: data.access_token)
      if (data.accessToken) {
        localStorage.setItem('admin_token', data.accessToken);
      }

      if (data.user && data.user.municipalityId) {
        localStorage.setItem('municipalityId', JSON.stringify(data.user.municipalityId));
      }

      router.push('/panel');
    } catch (error: any) {
      alert(error.message || 'Ocurrió un error al conectar con el servidor');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ backgroundColor: 'var(--md-sys-color-surface)' }}
    >
      {/* Background */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1756482681036-73b894513086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY28lMjB0ZWNobm9sb2d5JTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3NjUxMjgyMzd8MA&ixlib=rb-4.1.0&q=80&w=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Login Card */}
      <div
        className="w-full max-w-md p-8 z-10"
        style={{
          backgroundColor: 'var(--md-sys-color-surface-container-high)',
          borderRadius: 'var(--md-sys-shape-corner-large)',
          boxShadow: 'var(--md-sys-elevation-2)',
        }}
      >
        {/* Logo */}
          <div className="flex flex-col items-center mb-8">
              <div
                className="w-16 h-16 flex items-center justify-center mb-4 rounded-2xl shadow-md"
                style={{ backgroundColor: '#0AA85A' }}
                role="img"
                aria-label="Recicla.pe logo"
              >
            <FontAwesomeIcon icon={faCube} className="text-white text-2xl" />
          </div>
          <h1
            style={{
              fontSize: '28px',
              fontWeight: '500',
              color: 'var(--md-sys-color-on-surface)',
              marginBottom: '4px',
            }}
          >
            Recicla.pe Admin
          </h1>
          <p
            style={{
              fontSize: '14px',
              color: 'var(--md-sys-color-on-surface)',
              opacity: 0.7,
              letterSpacing: '0.25px',
            }}
          >
            Gestión Inteligente de Residuos Sólidos
          </p>
        </div>

        {/* Login Method Tabs */}
        <div 
          className="flex mb-2"
          style={{
            backgroundColor: 'var(--md-sys-color-surface-container)',
            borderRadius: 'var(--md-sys-shape-corner-medium)',
            padding: '4px',
          }}
        >
          <button
            type="button"
            onClick={() => setLoginMethod('email')}
            className="flex-1 py-2 px-4 transition-all"
            style={{
              backgroundColor: loginMethod === 'email' 
                ? 'var(--md-sys-color-secondary-container)' 
                : 'transparent',
              color: loginMethod === 'email'
                ? 'var(--md-sys-color-on-secondary-container)'
                : 'var(--md-sys-color-on-surface)',
              borderRadius: 'var(--md-sys-shape-corner-small)',
              fontSize: '14px',
              fontWeight: loginMethod === 'email' ? '500' : '400',
              opacity: loginMethod === 'email' ? 1 : 0.7,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Correo electrónico
          </button>
          <button
            type="button"
            onClick={() => setLoginMethod('dni')}
            className="flex-1 py-2 px-4 transition-all"
            style={{
              backgroundColor: loginMethod === 'dni' 
                ? 'var(--md-sys-color-secondary-container)' 
                : 'transparent',
              color: loginMethod === 'dni'
                ? 'var(--md-sys-color-on-secondary-container)'
                : 'var(--md-sys-color-on-surface)',
              borderRadius: 'var(--md-sys-shape-corner-small)',
              fontSize: '14px',
              fontWeight: loginMethod === 'dni' ? '500' : '400',
              opacity: loginMethod === 'dni' ? 1 : 0.7,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            DNI
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6 mb-8">
          {/* Email or DNI Field */}
          {loginMethod === 'email' ? (
            <TextField
              label="Correo electrónico"
              type="email"
              icon={faEnvelope}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              required
            />
          ) : (
            <TextField
              label="DNI"
              type="text"
              icon={faIdCard}
              value={dni}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 8);
                setDni(value);
              }}
              fullWidth
              required
              maxLength={8}
            />
          )}

          {/* Password Field */}
          <div className="mt-4">
            <TextField
              label="Contraseña"
              type="password"
              icon={faLock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
            />
          </div>

          {/* Submit Button */}
          <div className="mt-4">
            <Button
              variant="filled"
              fullWidth
              type="submit"
              disabled={isLoading}
              className="rounded-xl" // Ajusta a md, lg, xl o 2xl
            >
              {isLoading ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </div>
        </form>

        {/* Forgot Password Link */}
        <p
          className="text-center"
          style={{
            fontSize: '12px',
            color: 'var(--md-sys-color-on-surface)',
            opacity: 0.6,
            letterSpacing: '0.4px',
          }}
        >
          ¿Olvidaste tu contraseña?{' '}
          
          <span 
            style={{ 
              color: 'var(--md-sys-color-primary)', 
              cursor: 'pointer',
              fontWeight: '500',
            }}
            onClick={() => {
              alert('Funcionalidad de recuperación en desarrollo');
            }}
          >
            Recuperar acceso
          </span>
        </p>
      </div>
    </div>
  );
}