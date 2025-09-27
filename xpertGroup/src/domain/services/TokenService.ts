// Interface para servicio de tokens - Define el contrato para operaciones JWT
export interface TokenService {
  // Generar un token JWT para un usuario
  generateToken(userId: string): string;
  
  // Verificar y decodificar un token JWT
  verifyToken(token: string): { userId: string } | null;
  
  // Extraer el token del header Authorization
  extractTokenFromHeader(authHeader: string): string | null;
}