// Entidad de dominio Image - Representa una imagen de gato
export class ImageEntity {
  constructor(
    public readonly id: string,
    public readonly url: string,
    public readonly breedId: string,
    public readonly width?: number,
    public readonly height?: number
  ) {
    this.validateUrl(url);
  }

  // Lógica de dominio: validación de URL
  private validateUrl(url: string): void {
    try {
      new URL(url);
    } catch {
      throw new Error('Invalid image URL format');
    }
  }

  // Método de dominio: verificar si es una imagen de alta resolución
  public isHighResolution(): boolean {
    if (!this.width || !this.height) return false;
    return this.width >= 1920 && this.height >= 1080;
  }

  // Método de dominio: obtener aspect ratio
  public getAspectRatio(): number | null {
    if (!this.width || !this.height) return null;
    return this.width / this.height;
  }

  // Método de dominio: verificar si es formato cuadrado
  public isSquareFormat(): boolean {
    const ratio = this.getAspectRatio();
    return ratio ? Math.abs(ratio - 1) < 0.1 : false;
  }
}