import jwt from 'jsonwebtoken';
import { TokenService } from '../../domain/services/TokenService';

export class JwtTokenService implements TokenService {
  generateToken(userId: string): string {
    const secret = process.env.JWT_SECRET;
    
    if (!secret) {
      throw new Error('JWT_SECRET environment variable is not defined');
    }

    return jwt.sign({ userId }, secret, {
      expiresIn: '1h'
    });
  }

  verifyToken(token: string): { userId: string } | null {
    try {
      const secret = process.env.JWT_SECRET;
      
      if (!secret) {
        console.error('JWT_SECRET environment variable is not defined');
        return null;
      }

      const decoded = jwt.verify(token, secret);
      
      // jwt.verify puede retornar string o JwtPayload, nos aseguramos de retornar el formato correcto
      if (typeof decoded === 'string') {
        return null;
      }

      // Verificamos que el payload tenga userId
      if (decoded && typeof decoded === 'object' && 'userId' in decoded) {
        return { userId: decoded.userId as string };
      }

      return null;
      
    } catch (error) {
      console.error('Token verification failed:', error instanceof Error ? error.message : error);
      return null;
    }
  }

  extractTokenFromHeader(authHeader: string): string | null {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    return authHeader.substring(7); // Remove "Bearer " prefix
  }

  // Métodos legacy para compatibilidad con código existente
  generateTokenLegacy(payload: object): string {
    const secret = process.env.JWT_SECRET;
    
    if (!secret) {
      throw new Error('JWT_SECRET environment variable is not defined');
    }

    return jwt.sign(payload, secret, {
      expiresIn: '1h'
    });
  }

  verifyTokenLegacy(token: string): object | null {
    try {
      const secret = process.env.JWT_SECRET;
      
      if (!secret) {
        console.error('JWT_SECRET environment variable is not defined');
        return null;
      }

      const decoded = jwt.verify(token, secret);
      
      if (typeof decoded === 'string') {
        return null;
      }

      return decoded as object;
      
    } catch (error) {
      console.error('Token verification failed:', error instanceof Error ? error.message : error);
      return null;
    }
  }
}