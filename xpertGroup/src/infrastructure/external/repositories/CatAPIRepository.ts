import { CatEntity } from '../../../domain/entities/Cat.entity';
import { CatRepository } from '../../../domain/repositories/CatRepository';
import axios from 'axios';

export class CatAPIRepository implements CatRepository {
  private readonly baseUrl = 'https://api.thecatapi.com/v1';

  async getAllBreeds(): Promise<CatEntity[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/breeds`);
      
      return response.data.map((breed: any) => new CatEntity(
        breed.id,
        breed.name,
        breed.description || '',
        breed.origin || '',
        breed.temperament || '',
        breed.life_span || '',
        breed.weight || {},
        breed.image?.url || ''
      ));
    } catch (error) {
      console.error('Error fetching cat breeds from API:', error);
      throw new Error('Failed to fetch cat breeds');
    }
  }

  async getBreedById(breedId: string): Promise<CatEntity | null> {
    try {
      const response = await axios.get(`${this.baseUrl}/breeds/${breedId}`);
      const breed = response.data;
      
      return new CatEntity(
        breed.id,
        breed.name,
        breed.description || '',
        breed.origin || '',
        breed.temperament || '',
        breed.life_span || '',
        breed.weight || {},
        breed.image?.url || ''
      );
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      console.error(`Error fetching cat breed with ID ${breedId}:`, error);
      throw new Error(`Failed to fetch cat breed with ID ${breedId}`);
    }
  }

  async findBreedsByCharacteristics(criteria: {
    minAffectionLevel?: number;
    maxGroomingNeeds?: number;
    childFriendly?: boolean;
  }): Promise<CatEntity[]> {
    try {
      // Para esta implementación, obtenemos todas las razas y filtramos
      // En una implementación real podríamos usar query parameters de la API
      const allBreeds = await this.getAllBreeds();
      
      return allBreeds.filter(breed => {
        // Como TheCatAPI no devuelve directamente estos campos en el formato esperado,
        // por ahora retornamos todas las razas
        // En una implementación completa, mapearíamos los campos de la API real
        return true;
      });
    } catch (error) {
      console.error('Error filtering cat breeds:', error);
      throw new Error('Failed to filter cat breeds by characteristics');
    }
  }
}