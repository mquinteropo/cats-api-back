import bcrypt from 'bcrypt';
import { EncryptionService } from '../../domain/services/EncryptionService';

export class BcryptEncryptionService implements EncryptionService {
  private static readonly SALT_ROUNDS = 12;

  async hashPassword(password: string): Promise<string> {
    try {
      return await bcrypt.hash(password, BcryptEncryptionService.SALT_ROUNDS);
    } catch (error) {
      throw new Error('Failed to hash password');
    }
  }

  async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
    try {
      return await bcrypt.compare(password, hashedPassword);
    } catch (error) {
      return false;
    }
  }

  // Métodos legacy para compatibilidad con código existente
  async hash(plainText: string): Promise<string> {
    return this.hashPassword(plainText);
  }

  async compare(plainText: string, hashedText: string): Promise<boolean> {
    return this.comparePassword(plainText, hashedText);
  }
}