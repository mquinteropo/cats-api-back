// Caso de uso para obtener todas las razas de gatos
import { CatEntity } from '../../../domain/entities/Cat.entity';
import { CatRepository } from '../../../domain/repositories/CatRepository';

export class GetBreedsUseCase {
  constructor(private catRepository: CatRepository) {}

  async execute(): Promise<CatEntity[]> {
    try {
      return await this.catRepository.getAllBreeds();
    } catch (error) {
      console.error('Error in GetBreedsUseCase:', error);
      throw new Error('Failed to retrieve cat breeds');
    }
  }
}