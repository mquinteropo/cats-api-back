// Controlador Clean Architecture para operaciones de gatos
import { Request, Response } from 'express';
import { DependencyContainer } from '../../shared/container/DependencyContainer';

export class CleanCatController {
  private container: DependencyContainer;

  constructor() {
    this.container = new DependencyContainer();
  }

  public getAllBreeds = async (req: Request, res: Response): Promise<void> => {
    try {
      const breeds = await this.container.getBreedsUseCase.execute();
      
      res.status(200).json({
        success: true,
        message: 'Cat breeds retrieved successfully',
        data: breeds,
        count: breeds.length
      });
    } catch (error: any) {
      console.error('Error getting breeds:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to retrieve cat breeds'
      });
    }
  };

  public getBreedById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      
      const breed = await this.container.getBreedByIdUseCase.execute(id);
      
      res.status(200).json({
        success: true,
        message: 'Cat breed retrieved successfully',
        data: breed
      });
    } catch (error: any) {
      console.error('Error getting breed by ID:', error);
      
      if (error.message.includes('not found')) {
        res.status(404).json({
          success: false,
          message: error.message
        });
      } else {
        res.status(500).json({
          success: false,
          message: error.message || 'Failed to retrieve cat breed'
        });
      }
    }
  };

  public getImagesByBreedId = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const limit = parseInt(req.query.limit as string) || 10;
      
      const images = await this.container.getImagesByBreedIdUseCase.execute(id, limit);
      
      res.status(200).json({
        success: true,
        message: 'Images retrieved successfully',
        data: images,
        count: images.length
      });
    } catch (error: any) {
      console.error('Error getting images by breed ID:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to retrieve images'
      });
    }
  };
}