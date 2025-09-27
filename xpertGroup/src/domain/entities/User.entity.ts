// Entidad de dominio User - Lógica de negocio pura
export class UserEntity {
  constructor(
    public readonly id: string,
    public readonly username: string,
    public readonly email: string,
    private readonly hashedPassword: string,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date
  ) {
    this.validateEmail(email);
    this.validateUsername(username);
  }

  // Lógica de dominio: validación de email
  private validateEmail(email: string): void {
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }
  }

  // Lógica de dominio: validación de username
  private validateUsername(username: string): void {
    if (username.length < 3 || username.length > 50) {
      throw new Error('Username must be between 3 and 50 characters');
    }
  }

  // Método de dominio: obtener datos públicos (sin password)
  public getPublicData() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  // Método de dominio: verificar si el password es válido
  public getHashedPassword(): string {
    return this.hashedPassword;
  }
}