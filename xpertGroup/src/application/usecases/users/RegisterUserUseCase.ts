// Caso de uso para registrar usuario - Encapsula la lógica de negocio para crear nuevos usuarios
import { UserEntity } from '../../../domain/entities/User.entity';
import { UserRepository } from '../../../domain/repositories/UserRepository';
import { EncryptionService } from '../../../domain/services/EncryptionService';
import { CreateUserDto } from '../../../shared/types/user.types';

export class RegisterUserUseCase {
  constructor(
    private userRepository: UserRepository,
    private encryptionService: EncryptionService
  ) {}

  async execute(userData: CreateUserDto): Promise<UserEntity> {
    // Validar datos de entrada
    this.validateUserData(userData);

    // Verificar si el usuario ya existe
    const existingUser = await this.userRepository.existsByEmailOrUsername(
      userData.email,
      userData.username
    );
    
    if (existingUser) {
      throw new Error('User already exists with this email or username');
    }

    // Encriptar la contraseña
    const hashedPassword = await this.encryptionService.hashPassword(userData.password);

    // Crear el usuario
    return await this.userRepository.create(userData, hashedPassword);
  }

  private validateUserData(userData: CreateUserDto): void {
    if (!userData.username || userData.username.length < 3) {
      throw new Error('Username must be at least 3 characters long');
    }

    if (!userData.email || !this.isValidEmail(userData.email)) {
      throw new Error('Valid email is required');
    }

    if (!userData.password || userData.password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}