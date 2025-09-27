import { LoginUserUseCase } from '../../../src/application/usecases/users/LoginUserUseCase';
import { UserRepository } from '../../../src/domain/repositories/UserRepository';
import { EncryptionService } from '../../../src/domain/services/EncryptionService';
import { TokenService } from '../../../src/domain/services/TokenService';
import { UserEntity } from '../../../src/domain/entities/User.entity';
import { LoginUserDto } from '../../../src/shared/types/user.types';

// Mocks
const mockUserRepository: jest.Mocked<UserRepository> = {
  create: jest.fn(),
  findByEmail: jest.fn(),
  findById: jest.fn(),
  findByUsername: jest.fn(),
  existsByEmailOrUsername: jest.fn(),
};

const mockEncryptionService: jest.Mocked<EncryptionService> = {
  hashPassword: jest.fn(),
  comparePassword: jest.fn(),
};

const mockTokenService: jest.Mocked<TokenService> = {
  generateToken: jest.fn(),
  verifyToken: jest.fn(),
  extractTokenFromHeader: jest.fn(),
};

describe('LoginUserUseCase', () => {
  let loginUserUseCase: LoginUserUseCase;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    
    // Create use case instance
    loginUserUseCase = new LoginUserUseCase(
      mockUserRepository,
      mockEncryptionService,
      mockTokenService
    );
  });

  describe('execute', () => {
    const validLoginData: LoginUserDto = {
      email: 'test@example.com',
      password: 'password123'
    };

    const mockUser = new UserEntity('user123', 'testuser', 'test@example.com', 'hashed_password');
    const mockToken = 'jwt_token_123';

    test('should successfully login a user with valid credentials', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockEncryptionService.comparePassword.mockResolvedValue(true);
      mockTokenService.generateToken.mockReturnValue(mockToken);

      // Act
      const result = await loginUserUseCase.execute(validLoginData);

      // Assert
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith('test@example.com');
      expect(mockEncryptionService.comparePassword).toHaveBeenCalledWith(
        'password123',
        'hashed_password'
      );
      expect(mockTokenService.generateToken).toHaveBeenCalledWith('user123');
      
      expect(result).toEqual({
        user: mockUser,
        token: mockToken
      });
    });

    test('should throw error for non-existent user', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(null);

      // Act & Assert
      await expect(loginUserUseCase.execute(validLoginData))
        .rejects.toThrow('Invalid email or password');

      // Verify subsequent services are not called
      expect(mockEncryptionService.comparePassword).not.toHaveBeenCalled();
      expect(mockTokenService.generateToken).not.toHaveBeenCalled();
    });

    test('should throw error for invalid password', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockEncryptionService.comparePassword.mockResolvedValue(false);

      // Act & Assert
      await expect(loginUserUseCase.execute(validLoginData))
        .rejects.toThrow('Invalid email or password');

      // Verify token is not generated
      expect(mockTokenService.generateToken).not.toHaveBeenCalled();
    });

    test('should throw error for missing email', async () => {
      // Arrange
      const invalidLoginData = { ...validLoginData, email: '' };

      // Act & Assert
      await expect(loginUserUseCase.execute(invalidLoginData))
        .rejects.toThrow('Email and password are required');

      // Verify no repository calls were made
      expect(mockUserRepository.findByEmail).not.toHaveBeenCalled();
    });

    test('should throw error for missing password', async () => {
      // Arrange
      const invalidLoginData = { ...validLoginData, password: '' };

      // Act & Assert
      await expect(loginUserUseCase.execute(invalidLoginData))
        .rejects.toThrow('Email and password are required');

      // Verify no repository calls were made
      expect(mockUserRepository.findByEmail).not.toHaveBeenCalled();
    });

    test('should handle repository errors gracefully', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockRejectedValue(new Error('Database connection failed'));

      // Act & Assert
      await expect(loginUserUseCase.execute(validLoginData))
        .rejects.toThrow('Database connection failed');

      // Verify subsequent services are not called
      expect(mockEncryptionService.comparePassword).not.toHaveBeenCalled();
      expect(mockTokenService.generateToken).not.toHaveBeenCalled();
    });

    test('should handle encryption service errors gracefully', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockEncryptionService.comparePassword.mockRejectedValue(new Error('Password comparison failed'));

      // Act & Assert
      await expect(loginUserUseCase.execute(validLoginData))
        .rejects.toThrow('Password comparison failed');

      // Verify token service is not called
      expect(mockTokenService.generateToken).not.toHaveBeenCalled();
    });

    test('should handle token service errors gracefully', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockEncryptionService.comparePassword.mockResolvedValue(true);
      mockTokenService.generateToken.mockImplementation(() => {
        throw new Error('Token generation failed');
      });

      // Act & Assert
      await expect(loginUserUseCase.execute(validLoginData))
        .rejects.toThrow('Token generation failed');
    });

    test('should maintain data consistency in successful login', async () => {
      // Arrange
      mockUserRepository.findByEmail.mockResolvedValue(mockUser);
      mockEncryptionService.comparePassword.mockResolvedValue(true);
      mockTokenService.generateToken.mockReturnValue(mockToken);

      // Act
      const result = await loginUserUseCase.execute(validLoginData);

      // Assert - Verify that the returned user is the same instance
      expect(result.user).toBe(mockUser);
      expect(result.token).toBe(mockToken);
      
      // Verify call order
      const mockCalls = [
        mockUserRepository.findByEmail,
        mockEncryptionService.comparePassword,
        mockTokenService.generateToken
      ];

      // All mocks should have been called exactly once
      mockCalls.forEach(mock => {
        expect(mock).toHaveBeenCalledTimes(1);
      });
    });
  });
});