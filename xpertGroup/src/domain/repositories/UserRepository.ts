import { UserEntity } from '../entities/User.entity';
import { CreateUserDto } from '../../shared/types/user.types';

// Interface de repositorio - Define el contrato para acceso a datos de usuarios
export interface UserRepository {
  // Crear un nuevo usuario
  create(userData: CreateUserDto, hashedPassword: string): Promise<UserEntity>;
  
  // Buscar usuario por email
  findByEmail(email: string): Promise<UserEntity | null>;
  
  // Buscar usuario por ID
  findById(id: string): Promise<UserEntity | null>;
  
  // Buscar usuario por username
  findByUsername(username: string): Promise<UserEntity | null>;
  
  // Verificar si existe un usuario con email o username
  existsByEmailOrUsername(email: string, username: string): Promise<boolean>;
}