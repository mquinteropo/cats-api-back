// Caso de uso para obtener una raza de gato por ID
import { CatEntity } from '../../../domain/entities/Cat.entity';
import { CatRepository } from '../../../domain/repositories/CatRepository';

export class GetBreedByIdUseCase {
  constructor(private catRepository: CatRepository) {}

  async execute(breedId: string): Promise<CatEntity> {
    if (!breedId || breedId.trim() === '') {
      throw new Error('Breed ID is required');
    }

    try {
      const breed = await this.catRepository.getBreedById(breedId);
      
      if (!breed) {
        throw new Error(`Cat breed with ID ${breedId} not found`);
      }

      return breed;
    } catch (error) {
      if (error instanceof Error && error.message.includes('not found')) {
        throw error;
      }
      console.error('Error in GetBreedByIdUseCase:', error);
      throw new Error('Failed to retrieve cat breed');
    }
  }
}