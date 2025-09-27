// Nuevo controlador usando Clean Architecture - Presentación/UI Layer
import { Request, Response } from 'express';
import { DependencyContainer } from '../../shared/container/DependencyContainer';
import { CreateUserDto, LoginUserDto } from '../../shared/types/user.types';

export class CleanUserController {
  private container: DependencyContainer;

  constructor() {
    this.container = new DependencyContainer();
  }

  public register = async (req: Request, res: Response): Promise<void> => {
    try {
      const userData: CreateUserDto = req.body;
      
      const newUser = await this.container.registerUserUseCase.execute(userData);
      
      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser.getPublicData()
      });
    } catch (error: any) {
      console.error('Registration error:', error);
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to create user'
      });
    }
  };

  public login = async (req: Request, res: Response): Promise<void> => {
    try {
      const loginData: LoginUserDto = req.body;
      
      const result = await this.container.loginUserUseCase.execute(loginData);
      
      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: result.user.getPublicData(),
          token: result.token
        }
      });
    } catch (error: any) {
      console.error('Login error:', error);
      res.status(401).json({
        success: false,
        message: error.message || 'Authentication failed'
      });
    }
  };
}