export interface LoginRequest {
  correo: string;
  contrasena: string;
}

export interface LoginResponse {
  mensaje: string;
  token: string;
}

export interface RegisterRequest {
  nombre: string;
  correo: string;
  contrasena: string;
}

export interface RegisterResponse {
  mensaje: string;
  datos: {
    idUsuario: number;
    nombre: string;
    correo: string;
    verificado: boolean;
    fechaCreacion: string;
  };
}

export interface AuthContextType {
  token: string | null;
  isAuthenticated: boolean;

  login: (correo: string, contrasena: string) => Promise<boolean>;

  logout: () => Promise<void>;
}