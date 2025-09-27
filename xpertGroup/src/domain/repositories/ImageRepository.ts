import { ImageEntity } from '../entities/Image.entity';

// Interface de repositorio - Define el contrato para acceso a imágenes de gatos
export interface ImageRepository {
  // Obtener imágenes por ID de raza
  getImagesByBreedId(breedId: string, limit?: number): Promise<ImageEntity[]>;
  
  // Obtener una imagen específica por ID
  getImageById(imageId: string): Promise<ImageEntity | null>;
  
  // Obtener imágenes aleatorias
  getRandomImages(count: number): Promise<ImageEntity[]>;
}