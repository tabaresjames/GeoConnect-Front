import { jwtDecode } from "jwt-decode";

export interface JwtPayload {

  sub: string;

  email: string;

  nombre: string;

  exp: number;
}

export const decodeToken = (
  token: string
): JwtPayload => {

  return jwtDecode<JwtPayload>(token);
};