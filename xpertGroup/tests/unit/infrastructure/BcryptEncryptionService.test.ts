import { BcryptEncryptionService } from '../../../src/infrastructure/security/BcryptEncryptionService';

describe('BcryptEncryptionService', () => {
  let encryptionService: BcryptEncryptionService;

  beforeEach(() => {
    encryptionService = new BcryptEncryptionService();
  });

  describe('hashPassword', () => {
    test('should hash a password successfully', async () => {
      // Arrange
      const password = 'mySecretPassword123';

      // Act
      const hashedPassword = await encryptionService.hashPassword(password);

      // Assert
      expect(hashedPassword).toBeDefined();
      expect(hashedPassword).not.toBe(password);
      expect(hashedPassword.length).toBeGreaterThan(50); // bcrypt hashes are typically 60 characters
      expect(hashedPassword).toMatch(/^\$2[ab]\$\d{2}\$/); // bcrypt format
    });

    test('should produce different hashes for same password', async () => {
      // Arrange
      const password = 'samePassword123';

      // Act
      const hash1 = await encryptionService.hashPassword(password);
      const hash2 = await encryptionService.hashPassword(password);

      // Assert
      expect(hash1).not.toBe(hash2); // Different salts should produce different hashes
    });

    test('should handle empty password', async () => {
      // Arrange
      const password = '';

      // Act
      const hashedPassword = await encryptionService.hashPassword(password);

      // Assert
      expect(hashedPassword).toBeDefined();
      expect(hashedPassword).not.toBe('');
    });
  });

  describe('comparePassword', () => {
    test('should return true for correct password', async () => {
      // Arrange
      const password = 'correctPassword123';
      const hashedPassword = await encryptionService.hashPassword(password);

      // Act
      const isValid = await encryptionService.comparePassword(password, hashedPassword);

      // Assert
      expect(isValid).toBe(true);
    });

    test('should return false for incorrect password', async () => {
      // Arrange
      const correctPassword = 'correctPassword123';
      const incorrectPassword = 'wrongPassword456';
      const hashedPassword = await encryptionService.hashPassword(correctPassword);

      // Act
      const isValid = await encryptionService.comparePassword(incorrectPassword, hashedPassword);

      // Assert
      expect(isValid).toBe(false);
    });

    test('should return false for invalid hash', async () => {
      // Arrange
      const password = 'anyPassword123';
      const invalidHash = 'not_a_valid_bcrypt_hash';

      // Act
      const isValid = await encryptionService.comparePassword(password, invalidHash);

      // Assert
      expect(isValid).toBe(false);
    });

    test('should handle empty password comparison', async () => {
      // Arrange
      const emptyPassword = '';
      const hashedEmptyPassword = await encryptionService.hashPassword(emptyPassword);

      // Act
      const isValid = await encryptionService.comparePassword(emptyPassword, hashedEmptyPassword);

      // Assert
      expect(isValid).toBe(true);
    });

    test('should be case sensitive', async () => {
      // Arrange
      const password = 'CaseSensitivePassword';
      const hashedPassword = await encryptionService.hashPassword(password);
      const wrongCasePassword = 'casesensitivepassword';

      // Act
      const isValid = await encryptionService.comparePassword(wrongCasePassword, hashedPassword);

      // Assert
      expect(isValid).toBe(false);
    });
  });

  describe('Legacy methods (backward compatibility)', () => {
    test('hash method should work like hashPassword', async () => {
      // Arrange
      const password = 'testPassword123';

      // Act
      const hashedPassword = await encryptionService.hash(password);

      // Assert
      expect(hashedPassword).toBeDefined();
      expect(hashedPassword).not.toBe(password);
      expect(hashedPassword.length).toBeGreaterThan(50);
    });

    test('compare method should work like comparePassword', async () => {
      // Arrange
      const password = 'testPassword123';
      const hashedPassword = await encryptionService.hash(password);

      // Act
      const isValid = await encryptionService.compare(password, hashedPassword);

      // Assert
      expect(isValid).toBe(true);
    });

    test('legacy methods should be consistent with new methods', async () => {
      // Arrange
      const password = 'consistencyTest123';

      // Act - Mix legacy and new methods
      const hashOld = await encryptionService.hash(password);
      const hashNew = await encryptionService.hashPassword(password);
      
      const isValidOldHash = await encryptionService.comparePassword(password, hashOld);
      const isValidNewHash = await encryptionService.compare(password, hashNew);

      // Assert
      expect(isValidOldHash).toBe(true);
      expect(isValidNewHash).toBe(true);
    });
  });

  describe('Performance and Reliability', () => {
    test('should handle multiple concurrent operations', async () => {
      // Arrange
      const passwords = ['pass1', 'pass2', 'pass3', 'pass4', 'pass5'];

      // Act
      const hashPromises = passwords.map(pass => encryptionService.hashPassword(pass));
      const hashes = await Promise.all(hashPromises);

      // Assert
      expect(hashes).toHaveLength(5);
      hashes.forEach((hash, index) => {
        expect(hash).toBeDefined();
        expect(hash).not.toBe(passwords[index]);
      });

      // Verify all hashes are different
      const uniqueHashes = new Set(hashes);
      expect(uniqueHashes.size).toBe(5);
    });
  });
});