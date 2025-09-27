import { Request, Response, NextFunction } from 'express';
import { JwtTokenService } from '../infrastructure/security/JwtTokenService';

// Extender la interfaz Request para incluir la propiedad user
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email?: string;
        username?: string;
        iat?: number;
        exp?: number;
      };
    }
  }
}

// Instancia del servicio de tokens Clean Architecture
const tokenService = new JwtTokenService();

/**
 * Middleware de autenticación JWT usando Clean Architecture
 * Verifica el token en el header Authorization y agrega los datos del usuario a req.user
 */
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  try {
    console.log('🔐 Clean Auth Middleware: Processing request to', req.path);
    
    const authHeader = req.headers.authorization;
    console.log('📋 Auth Header:', authHeader ? 'Present' : 'Missing');

    if (!authHeader) {
      console.log('❌ No authorization header provided');
      res.status(401).json({ 
        success: false, 
        message: 'Authorization header is required' 
      });
      return;
    }

    // Extraer token del header usando el servicio Clean Architecture
    const token = tokenService.extractTokenFromHeader(authHeader);
    console.log('🎫 Extracted token:', token ? `${token.substring(0, 20)}...` : 'Invalid format');
    
    if (!token) {
      console.log('❌ Invalid token format or missing token');
      res.status(401).json({ 
        success: false, 
        message: 'Bearer token is required' 
      });
      return;
    }

    // Verificar token usando el servicio Clean Architecture
    const decoded = tokenService.verifyToken(token);
    console.log('🔍 Token verification result:', decoded ? 'Valid' : 'Invalid');
    
    if (!decoded) {
      console.log('❌ Token verification failed');
      res.status(401).json({ 
        success: false, 
        message: 'Invalid or expired token' 
      });
      return;
    }

    console.log('✅ Token verified successfully for userId:', decoded.userId);

    // Agregar información del usuario a la request
    req.user = {
      userId: decoded.userId,
      email: undefined, // Se puede expandir más adelante
      username: undefined // Se puede expandir más adelante
    };

    console.log('👤 User attached to request:', req.user.userId);
    next();
  } catch (error: any) {
    console.error('💥 Clean Auth middleware error:', error);
    res.status(401).json({ 
      success: false, 
      message: 'Authentication failed',
      error: error.message 
    });
  }
};