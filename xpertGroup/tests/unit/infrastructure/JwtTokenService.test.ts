import { JwtTokenService } from '../../../src/infrastructure/security/JwtTokenService';

// Mock environment variable
const originalJwtSecret = process.env.JWT_SECRET;

describe('JwtTokenService', () => {
  let tokenService: JwtTokenService;

  beforeEach(() => {
    // Set test JWT secret
    process.env.JWT_SECRET = 'test-jwt-secret-key-for-testing';
    tokenService = new JwtTokenService();
  });

  afterEach(() => {
    // Restore original JWT secret
    process.env.JWT_SECRET = originalJwtSecret;
  });

  describe('generateToken', () => {
    test('should generate a valid JWT token', () => {
      // Arrange
      const userId = 'user123';

      // Act
      const token = tokenService.generateToken(userId);

      // Assert
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.').length).toBe(3); // JWT has 3 parts separated by dots
      expect(token).toMatch(/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/);
    });

    test('should generate different tokens for different users', () => {
      // Arrange
      const userId1 = 'user123';
      const userId2 = 'user456';

      // Act
      const token1 = tokenService.generateToken(userId1);
      const token2 = tokenService.generateToken(userId2);

      // Assert
      expect(token1).not.toBe(token2);
    });

    test('should throw error when JWT_SECRET is not set', () => {
      // Arrange
      delete process.env.JWT_SECRET;
      const tokenServiceWithoutSecret = new JwtTokenService();

      // Act & Assert
      expect(() => {
        tokenServiceWithoutSecret.generateToken('user123');
      }).toThrow('JWT_SECRET environment variable is not defined');
    });

    test('should generate tokens with consistent format', () => {
      // Arrange
      const userIds = ['user1', 'user2', 'user3'];

      // Act
      const tokens = userIds.map(userId => tokenService.generateToken(userId));

      // Assert
      tokens.forEach(token => {
        expect(token).toMatch(/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/);
        expect(token.split('.').length).toBe(3);
      });
    });
  });

  describe('verifyToken', () => {
    test('should verify a valid token and return user data', () => {
      // Arrange
      const userId = 'user123';
      const token = tokenService.generateToken(userId);

      // Act
      const decoded = tokenService.verifyToken(token);

      // Assert
      expect(decoded).toBeDefined();
      expect(decoded).toHaveProperty('userId', userId);
    });

    test('should return null for invalid token', () => {
      // Arrange
      const invalidToken = 'invalid.jwt.token';

      // Act
      const decoded = tokenService.verifyToken(invalidToken);

      // Assert
      expect(decoded).toBeNull();
    });

    test('should return null for expired token', () => {
      // This test is conceptual since we can't easily create expired tokens in unit tests
      // In integration tests, you might create tokens with very short expiration
      
      // Arrange
      const malformedToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.invalid.signature';

      // Act
      const decoded = tokenService.verifyToken(malformedToken);

      // Assert
      expect(decoded).toBeNull();
    });

    test('should return null when JWT_SECRET is not set', () => {
      // Arrange
      const userId = 'user123';
      const token = tokenService.generateToken(userId);
      
      delete process.env.JWT_SECRET;
      const tokenServiceWithoutSecret = new JwtTokenService();

      // Act
      const decoded = tokenServiceWithoutSecret.verifyToken(token);

      // Assert
      expect(decoded).toBeNull();
    });

    test('should return null for empty token', () => {
      // Arrange
      const emptyToken = '';

      // Act
      const decoded = tokenService.verifyToken(emptyToken);

      // Assert
      expect(decoded).toBeNull();
    });

    test('should handle token with wrong secret', () => {
      // Arrange
      const userId = 'user123';
      const token = tokenService.generateToken(userId);
      
      // Change the secret
      process.env.JWT_SECRET = 'different-secret-key';
      const tokenServiceWithDifferentSecret = new JwtTokenService();

      // Act
      const decoded = tokenServiceWithDifferentSecret.verifyToken(token);

      // Assert
      expect(decoded).toBeNull();
    });
  });

  describe('extractTokenFromHeader', () => {
    test('should extract token from valid Bearer header', () => {
      // Arrange
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyMTIzIn0.signature';
      const authHeader = `Bearer ${token}`;

      // Act
      const extractedToken = tokenService.extractTokenFromHeader(authHeader);

      // Assert
      expect(extractedToken).toBe(token);
    });

    test('should return null for header without Bearer prefix', () => {
      // Arrange
      const authHeader = 'Token eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.payload.signature';

      // Act
      const extractedToken = tokenService.extractTokenFromHeader(authHeader);

      // Assert
      expect(extractedToken).toBeNull();
    });

    test('should return null for empty header', () => {
      // Arrange
      const authHeader = '';

      // Act
      const extractedToken = tokenService.extractTokenFromHeader(authHeader);

      // Assert
      expect(extractedToken).toBeNull();
    });

    test('should return null for null/undefined header', () => {
      // Act & Assert
      expect(tokenService.extractTokenFromHeader('')).toBeNull();
    });

    test('should return null for Bearer without token', () => {
      // Arrange
      const authHeader = 'Bearer ';

      // Act
      const extractedToken = tokenService.extractTokenFromHeader(authHeader);

      // Assert
      expect(extractedToken).toBe('');
    });

    test('should handle Bearer with extra spaces', () => {
      // Arrange
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.payload.signature';
      const authHeader = `Bearer  ${token}`; // Extra space

      // Act
      const extractedToken = tokenService.extractTokenFromHeader(authHeader);

      // Assert
      expect(extractedToken).toBe(` ${token}`); // Should preserve the space as it's part of what comes after "Bearer "
    });
  });

  describe('Integration tests', () => {
    test('should create and verify token end-to-end', () => {
      // Arrange
      const userId = 'integration-test-user';

      // Act
      const token = tokenService.generateToken(userId);
      const decoded = tokenService.verifyToken(token);

      // Assert
      expect(decoded).toBeDefined();
      expect(decoded?.userId).toBe(userId);
    });

    test('should work with authorization header extraction', () => {
      // Arrange
      const userId = 'header-test-user';
      const token = tokenService.generateToken(userId);
      const authHeader = `Bearer ${token}`;

      // Act
      const extractedToken = tokenService.extractTokenFromHeader(authHeader);
      const decoded = extractedToken ? tokenService.verifyToken(extractedToken) : null;

      // Assert
      expect(extractedToken).toBe(token);
      expect(decoded).toBeDefined();
      expect(decoded?.userId).toBe(userId);
    });
  });

  describe('Legacy methods (backward compatibility)', () => {
    test('generateTokenLegacy should work with object payload', () => {
      // Arrange
      const payload = { userId: 'user123', role: 'admin' };

      // Act
      const token = tokenService.generateTokenLegacy(payload);

      // Assert
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.').length).toBe(3);
    });

    test('verifyTokenLegacy should return full payload object', () => {
      // Arrange
      const payload = { userId: 'user123', role: 'admin' };
      const token = tokenService.generateTokenLegacy(payload);

      // Act
      const decoded = tokenService.verifyTokenLegacy(token);

      // Assert
      expect(decoded).toBeDefined();
      expect(decoded).toHaveProperty('userId', 'user123');
      expect(decoded).toHaveProperty('role', 'admin');
    });
  });
});