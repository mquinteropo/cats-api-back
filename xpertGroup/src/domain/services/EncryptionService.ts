// Interface para servicio de encriptación - Define el contrato para operaciones de hash y verificación
export interface EncryptionService {
  // Encriptar una contraseña usando hash
  hashPassword(password: string): Promise<string>;
  
  // Comparar contraseña plain text con hash
  comparePassword(password: string, hashedPassword: string): Promise<boolean>;
}