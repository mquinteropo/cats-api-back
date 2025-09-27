import { UserEntity } from '../../../src/domain/entities/User.entity';

describe('UserEntity', () => {
  describe('Constructor and Validation', () => {
    test('should create a valid user entity', () => {
      // Arrange
      const userData = {
        id: '123',
        username: 'testuser',
        email: 'test@example.com',
        hashedPassword: 'hashedpassword123',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Act
      const user = new UserEntity(
        userData.id,
        userData.username,
        userData.email,
        userData.hashedPassword,
        userData.createdAt,
        userData.updatedAt
      );

      // Assert
      expect(user.id).toBe(userData.id);
      expect(user.username).toBe(userData.username);
      expect(user.email).toBe(userData.email);
      expect(user.createdAt).toBe(userData.createdAt);
      expect(user.updatedAt).toBe(userData.updatedAt);
    });

    test('should throw error for invalid email format', () => {
      // Arrange & Act & Assert
      expect(() => {
        new UserEntity('123', 'testuser', 'invalid-email', 'hashedpass');
      }).toThrow('Invalid email format');
    });

    test('should throw error for username too short', () => {
      // Arrange & Act & Assert
      expect(() => {
        new UserEntity('123', 'ab', 'test@example.com', 'hashedpass');
      }).toThrow('Username must be between 3 and 50 characters');
    });

    test('should throw error for username too long', () => {
      // Arrange
      const longUsername = 'a'.repeat(51);

      // Act & Assert
      expect(() => {
        new UserEntity('123', longUsername, 'test@example.com', 'hashedpass');
      }).toThrow('Username must be between 3 and 50 characters');
    });

    test('should accept valid email formats according to entity regex', () => {
      const validEmails = [
        'user@example.com',
        'user.name@example.co.uk',
        'user123@test.org'
        // Note: El regex de la entidad es restrictivo: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
        // No acepta + ni dominios como .io
      ];

      validEmails.forEach(email => {
        expect(() => {
          new UserEntity('123', 'testuser', email, 'hashedpass');
        }).not.toThrow();
      });
    });
  });

  describe('Domain Methods', () => {
    let user: UserEntity;

    beforeEach(() => {
      user = new UserEntity(
        '123',
        'testuser',
        'test@example.com',
        'hashedpassword123'
      );
    });

    test('getPublicData should return user data without password', () => {
      // Act
      const publicData = user.getPublicData();

      // Assert
      expect(publicData).toHaveProperty('id', '123');
      expect(publicData).toHaveProperty('username', 'testuser');
      expect(publicData).toHaveProperty('email', 'test@example.com');
      expect(publicData).toHaveProperty('createdAt');
      expect(publicData).toHaveProperty('updatedAt');
      expect(publicData).not.toHaveProperty('password');
      expect(publicData).not.toHaveProperty('hashedPassword');
    });

    test('getHashedPassword should return the hashed password', () => {
      // Act
      const hashedPassword = user.getHashedPassword();

      // Assert
      expect(hashedPassword).toBe('hashedpassword123');
    });
  });
});