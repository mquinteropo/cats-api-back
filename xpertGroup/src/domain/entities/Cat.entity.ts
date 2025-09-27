// Entidad de dominio Cat - Representa una raza de gato
export class CatEntity {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly origin: string,
    public readonly description: string,
    public readonly temperament: string,
    public readonly lifeSpan: string,
    public readonly weight: {
      imperial: string;
      metric: string;
    },
    public readonly characteristics?: {
      adaptability?: number;
      affectionLevel?: number;
      childFriendly?: number;
      dogFriendly?: number;
      energyLevel?: number;
      grooming?: number;
      healthIssues?: number;
      intelligence?: number;
      sheddingLevel?: number;
      socialNeeds?: number;
      strangerFriendly?: number;
      vocalisation?: number;
    },
    public readonly urls?: {
      cfaUrl?: string;
      vetstreetUrl?: string;
      vcahospitalsUrl?: string;
      wikipediaUrl?: string;
    }
  ) {}

  // Método de dominio: verificar si es una raza rara
  public isRareBreed(): boolean {
    return this.characteristics?.healthIssues === 0;
  }

  // Método de dominio: obtener nivel de cuidado requerido
  public getCareLevel(): 'Low' | 'Medium' | 'High' {
    const grooming = this.characteristics?.grooming || 0;
    const health = this.characteristics?.healthIssues || 0;
    
    const careScore = grooming + health;
    
    if (careScore <= 2) return 'Low';
    if (careScore <= 4) return 'Medium';
    return 'High';
  }

  // Método de dominio: verificar si es apto para familias
  public isFamilyFriendly(): boolean {
    const childFriendly = this.characteristics?.childFriendly || 0;
    const affection = this.characteristics?.affectionLevel || 0;
    
    return childFriendly >= 3 && affection >= 4;
  }
}