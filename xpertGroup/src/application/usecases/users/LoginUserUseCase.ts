// Caso de uso para login de usuario - Encapsula la lógica de autenticación
import { UserEntity } from '../../../domain/entities/User.entity';
import { UserRepository } from '../../../domain/repositories/UserRepository';
import { EncryptionService } from '../../../domain/services/EncryptionService';
import { TokenService } from '../../../domain/services/TokenService';
import { LoginUserDto } from '../../../shared/types/user.types';

export interface LoginResult {
  user: UserEntity;
  token: string;
}

export class LoginUserUseCase {
  constructor(
    private userRepository: UserRepository,
    private encryptionService: EncryptionService,
    private tokenService: TokenService
  ) {}

  async execute(loginData: LoginUserDto): Promise<LoginResult> {
    // Validar datos de entrada
    this.validateLoginData(loginData);

    // Buscar usuario por email
    const user = await this.userRepository.findByEmail(loginData.email);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verificar contraseña
    const isPasswordValid = await this.encryptionService.comparePassword(
      loginData.password,
      user.getHashedPassword()
    );

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Generar token
    const token = this.tokenService.generateToken(user.id);

    return {
      user,
      token
    };
  }

  private validateLoginData(loginData: LoginUserDto): void {
    if (!loginData.email || !loginData.password) {
      throw new Error('Email and password are required');
    }
  }
}