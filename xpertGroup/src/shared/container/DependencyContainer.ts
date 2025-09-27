// Contenedor de dependencias - Implementa Dependency Injection para Clean Architecture
import { UserRepository } from '../../domain/repositories/UserRepository';
import { CatRepository } from '../../domain/repositories/CatRepository';
import { ImageRepository } from '../../domain/repositories/ImageRepository';
import { EncryptionService } from '../../domain/services/EncryptionService';
import { TokenService } from '../../domain/services/TokenService';

// Casos de uso
import { RegisterUserUseCase } from '../../application/usecases/users/RegisterUserUseCase';
import { LoginUserUseCase } from '../../application/usecases/users/LoginUserUseCase';
import { GetBreedsUseCase } from '../../application/usecases/cats/GetBreedsUseCase';
import { GetBreedByIdUseCase } from '../../application/usecases/cats/GetBreedByIdUseCase';
import { GetImagesByBreedIdUseCase } from '../../application/usecases/cats/GetImagesByBreedIdUseCase';

// Implementaciones de infraestructura
import { MongoUserRepository } from '../../infrastructure/database/repositories/MongoUserRepository';
import { CatAPIRepository } from '../../infrastructure/external/repositories/CatAPIRepository';
import { CatImageAPIRepository } from '../../infrastructure/external/repositories/CatImageAPIRepository';
import { BcryptEncryptionService } from '../../infrastructure/security/BcryptEncryptionService';
import { JwtTokenService } from '../../infrastructure/security/JwtTokenService';

export class DependencyContainer {
  // Repositorios
  private _userRepository: UserRepository;
  private _catRepository: CatRepository;
  private _imageRepository: ImageRepository;
  
  // Servicios
  private _encryptionService: EncryptionService;
  private _tokenService: TokenService;
  
  // Casos de uso
  private _registerUserUseCase: RegisterUserUseCase;
  private _loginUserUseCase: LoginUserUseCase;
  private _getBreedsUseCase: GetBreedsUseCase;
  private _getBreedByIdUseCase: GetBreedByIdUseCase;
  private _getImagesByBreedIdUseCase: GetImagesByBreedIdUseCase;

  constructor() {
    // Inicializar dependencias de infraestructura
    this._userRepository = new MongoUserRepository();
    this._catRepository = new CatAPIRepository();
    this._imageRepository = new CatImageAPIRepository();
    this._encryptionService = new BcryptEncryptionService();
    this._tokenService = new JwtTokenService();
    
    // Inicializar casos de uso con dependencias inyectadas
    this._registerUserUseCase = new RegisterUserUseCase(
      this._userRepository,
      this._encryptionService
    );
    
    this._loginUserUseCase = new LoginUserUseCase(
      this._userRepository,
      this._encryptionService,
      this._tokenService
    );
    
    this._getBreedsUseCase = new GetBreedsUseCase(this._catRepository);
    this._getBreedByIdUseCase = new GetBreedByIdUseCase(this._catRepository);
    this._getImagesByBreedIdUseCase = new GetImagesByBreedIdUseCase(this._imageRepository);
  }

  // Getters para repositorios
  get userRepository(): UserRepository {
    return this._userRepository;
  }

  get catRepository(): CatRepository {
    return this._catRepository;
  }

  get imageRepository(): ImageRepository {
    return this._imageRepository;
  }

  // Getters para servicios
  get encryptionService(): EncryptionService {
    return this._encryptionService;
  }

  get tokenService(): TokenService {
    return this._tokenService;
  }

  // Getters para casos de uso
  get registerUserUseCase(): RegisterUserUseCase {
    return this._registerUserUseCase;
  }

  get loginUserUseCase(): LoginUserUseCase {
    return this._loginUserUseCase;
  }

  get getBreedsUseCase(): GetBreedsUseCase {
    return this._getBreedsUseCase;
  }

  get getBreedByIdUseCase(): GetBreedByIdUseCase {
    return this._getBreedByIdUseCase;
  }

  get getImagesByBreedIdUseCase(): GetImagesByBreedIdUseCase {
    return this._getImagesByBreedIdUseCase;
  }
}