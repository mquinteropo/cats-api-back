// Caso de uso para obtener imágenes de una raza específica
import { ImageEntity } from '../../../domain/entities/Image.entity';
import { ImageRepository } from '../../../domain/repositories/ImageRepository';

export class GetImagesByBreedIdUseCase {
  constructor(private imageRepository: ImageRepository) {}

  async execute(breedId: string, limit: number = 10): Promise<ImageEntity[]> {
    if (!breedId || breedId.trim() === '') {
      throw new Error('Breed ID is required');
    }

    if (limit <= 0 || limit > 50) {
      throw new Error('Limit must be between 1 and 50');
    }

    try {
      return await this.imageRepository.getImagesByBreedId(breedId, limit);
    } catch (error) {
      console.error('Error in GetImagesByBreedIdUseCase:', error);
      throw new Error(`Failed to retrieve images for breed ${breedId}`);
    }
  }
}