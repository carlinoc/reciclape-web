// web/src/types/auth.types.ts
export type LoginMethod = 'email' | 'dni';

export interface LoginCredentials {
  email?: string;
  dni?: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}