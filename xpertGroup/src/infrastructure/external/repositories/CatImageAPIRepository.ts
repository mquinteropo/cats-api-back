import { ImageEntity } from '../../../domain/entities/Image.entity';
import { ImageRepository } from '../../../domain/repositories/ImageRepository';
import axios from 'axios';

export class CatImageAPIRepository implements ImageRepository {
  private readonly baseUrl = 'https://api.thecatapi.com/v1';

  async getImagesByBreedId(breedId: string, limit: number = 10): Promise<ImageEntity[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/images/search`, {
        params: {
          breed_ids: breedId,
          limit,
          has_breeds: 1
        }
      });
      
      return response.data.map((imageData: any) => new ImageEntity(
        imageData.id,
        imageData.url,
        breedId,
        imageData.width,
        imageData.height
      ));
    } catch (error) {
      console.error(`Error fetching images for breed ${breedId}:`, error);
      throw new Error(`Failed to fetch images for breed ${breedId}`);
    }
  }

  async getImageById(imageId: string): Promise<ImageEntity | null> {
    try {
      const response = await axios.get(`${this.baseUrl}/images/${imageId}`);
      const imageData = response.data;
      
      return new ImageEntity(
        imageData.id,
        imageData.url,
        imageData.breeds?.[0]?.id || 'unknown',
        imageData.width,
        imageData.height
      );
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      console.error(`Error fetching image with ID ${imageId}:`, error);
      throw new Error(`Failed to fetch image with ID ${imageId}`);
    }
  }

  async getRandomImages(count: number = 10): Promise<ImageEntity[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/images/search`, {
        params: {
          limit: count,
          has_breeds: 1
        }
      });
      
      return response.data.map((imageData: any) => new ImageEntity(
        imageData.id,
        imageData.url,
        imageData.breeds?.[0]?.id || 'unknown',
        imageData.width,
        imageData.height
      ));
    } catch (error) {
      console.error('Error fetching random cat images:', error);
      throw new Error('Failed to fetch random cat images');
    }
  }
}