import { RegisterUserUseCase } from '../../../src/application/usecases/users/RegisterUserUseCase';
import { UserRepository } from '../../../src/domain/repositories/UserRepository';
import { EncryptionService } from '../../../src/domain/services/EncryptionService';
import { UserEntity } from '../../../src/domain/entities/User.entity';
import { CreateUserDto } from '../../../src/shared/types/user.types';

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

describe('RegisterUserUseCase', () => {
  let registerUserUseCase: RegisterUserUseCase;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    
    // Create use case instance
    registerUserUseCase = new RegisterUserUseCase(
      mockUserRepository,
      mockEncryptionService
    );
  });

  describe('execute', () => {
    const validUserData: CreateUserDto = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    };

    test('should successfully register a new user', async () => {
      // Arrange
      const hashedPassword = 'hashed_password_123';
      const createdUser = new UserEntity('user123', 'testuser', 'test@example.com', hashedPassword);

      mockUserRepository.existsByEmailOrUsername.mockResolvedValue(false);
      mockEncryptionService.hashPassword.mockResolvedValue(hashedPassword);
      mockUserRepository.create.mockResolvedValue(createdUser);

      // Act
      const result = await registerUserUseCase.execute(validUserData);

      // Assert
      expect(mockUserRepository.existsByEmailOrUsername).toHaveBeenCalledWith(
        'test@example.com',
        'testuser'
      );
      expect(mockEncryptionService.hashPassword).toHaveBeenCalledWith('password123');
      expect(mockUserRepository.create).toHaveBeenCalledWith(validUserData, hashedPassword);
      expect(result).toBe(createdUser);
    });

    test('should throw error if user already exists', async () => {
      // Arrange
      mockUserRepository.existsByEmailOrUsername.mockResolvedValue(true);

      // Act & Assert
      await expect(registerUserUseCase.execute(validUserData))
        .rejects.toThrow('User already exists with this email or username');

      // Verify that we don't proceed to hash password or create user
      expect(mockEncryptionService.hashPassword).not.toHaveBeenCalled();
      expect(mockUserRepository.create).not.toHaveBeenCalled();
    });

    test('should throw error for invalid username (too short)', async () => {
      // Arrange
      const invalidUserData = { ...validUserData, username: 'ab' };

      // Act & Assert
      await expect(registerUserUseCase.execute(invalidUserData))
        .rejects.toThrow('Username must be at least 3 characters long');

      // Verify no repository calls were made
      expect(mockUserRepository.existsByEmailOrUsername).not.toHaveBeenCalled();
    });

    test('should throw error for invalid email', async () => {
      // Arrange
      const invalidUserData = { ...validUserData, email: 'invalid-email' };

      // Act & Assert
      await expect(registerUserUseCase.execute(invalidUserData))
        .rejects.toThrow('Valid email is required');

      // Verify no repository calls were made
      expect(mockUserRepository.existsByEmailOrUsername).not.toHaveBeenCalled();
    });

    test('should throw error for invalid password (too short)', async () => {
      // Arrange
      const invalidUserData = { ...validUserData, password: '123' };

      // Act & Assert
      await expect(registerUserUseCase.execute(invalidUserData))
        .rejects.toThrow('Password must be at least 6 characters long');

      // Verify no repository calls were made
      expect(mockUserRepository.existsByEmailOrUsername).not.toHaveBeenCalled();
    });

    test('should throw error for missing username', async () => {
      // Arrange
      const invalidUserData = { ...validUserData, username: '' };

      // Act & Assert
      await expect(registerUserUseCase.execute(invalidUserData))
        .rejects.toThrow('Username must be at least 3 characters long');
    });

    test('should throw error for missing email', async () => {
      // Arrange
      const invalidUserData = { ...validUserData, email: '' };

      // Act & Assert
      await expect(registerUserUseCase.execute(invalidUserData))
        .rejects.toThrow('Valid email is required');
    });

    test('should throw error for missing password', async () => {
      // Arrange
      const invalidUserData = { ...validUserData, password: '' };

      // Act & Assert
      await expect(registerUserUseCase.execute(invalidUserData))
        .rejects.toThrow('Password must be at least 6 characters long');
    });

    test('should handle repository errors gracefully', async () => {
      // Arrange
      mockUserRepository.existsByEmailOrUsername.mockResolvedValue(false);
      mockEncryptionService.hashPassword.mockResolvedValue('hashed_password');
      mockUserRepository.create.mockRejectedValue(new Error('Database connection failed'));

      // Act & Assert
      await expect(registerUserUseCase.execute(validUserData))
        .rejects.toThrow('Database connection failed');

      // Verify the flow was attempted
      expect(mockUserRepository.existsByEmailOrUsername).toHaveBeenCalled();
      expect(mockEncryptionService.hashPassword).toHaveBeenCalled();
      expect(mockUserRepository.create).toHaveBeenCalled();
    });

    test('should handle encryption service errors gracefully', async () => {
      // Arrange
      mockUserRepository.existsByEmailOrUsername.mockResolvedValue(false);
      mockEncryptionService.hashPassword.mockRejectedValue(new Error('Hashing failed'));

      // Act & Assert
      await expect(registerUserUseCase.execute(validUserData))
        .rejects.toThrow('Hashing failed');

      // Verify the flow was attempted up to the encryption step
      expect(mockUserRepository.existsByEmailOrUsername).toHaveBeenCalled();
      expect(mockEncryptionService.hashPassword).toHaveBeenCalled();
      expect(mockUserRepository.create).not.toHaveBeenCalled();
    });
  });
});