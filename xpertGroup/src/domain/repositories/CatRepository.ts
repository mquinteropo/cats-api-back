import { CatEntity } from '../entities/Cat.entity';

// Interface de repositorio - Define el contrato para acceso a datos de gatos
export interface CatRepository {
  // Obtener todas las razas de gatos
  getAllBreeds(): Promise<CatEntity[]>;
  
  // Obtener una raza específica por ID
  getBreedById(breedId: string): Promise<CatEntity | null>;
  
  // Buscar razas por características
  findBreedsByCharacteristics(criteria: {
    minAffectionLevel?: number;
    maxGroomingNeeds?: number;
    childFriendly?: boolean;
  }): Promise<CatEntity[]>;
}