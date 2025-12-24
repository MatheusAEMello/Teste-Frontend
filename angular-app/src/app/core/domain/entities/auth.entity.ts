export interface UserRole {
  id: number;
  name: string;
  slug: string;
  permissions?: Permission[];
}

export interface Permission {
  id: number;
  name: string;
  slug: string;
  resource?: string;
  action?: string;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  roles?: UserRole[];
  permissions?: Permission[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
  expiresIn?: number;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
}

