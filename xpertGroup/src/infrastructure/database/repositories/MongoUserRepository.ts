import { UserEntity } from '../../../domain/entities/User.entity';
import { UserRepository } from '../../../domain/repositories/UserRepository';
import { CreateUserDto } from '../../../shared/types/user.types';
import { UserModel, IUserDocument } from '../models/User.model';

export class MongoUserRepository implements UserRepository {
  async create(userData: CreateUserDto, hashedPassword: string): Promise<UserEntity> {
    try {
      const newUser = new UserModel({
        username: userData.username,
        email: userData.email,
        password: hashedPassword
      });

      const savedUser = await newUser.save();
      return this.mapDocumentToEntity(savedUser);
      
    } catch (error: any) {
      if (error.code === 11000) {
        throw new Error('User already exists with this email or username');
      }
      throw new Error('Failed to create user');
    }
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    try {
      const user = await UserModel.findOne({ email });
      return user ? this.mapDocumentToEntity(user) : null;
    } catch (error) {
      throw new Error('Failed to find user by email');
    }
  }

  async findById(id: string): Promise<UserEntity | null> {
    try {
      const user = await UserModel.findById(id);
      return user ? this.mapDocumentToEntity(user) : null;
    } catch (error) {
      throw new Error('Failed to find user by ID');
    }
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    try {
      const user = await UserModel.findOne({ username });
      return user ? this.mapDocumentToEntity(user) : null;
    } catch (error) {
      throw new Error('Failed to find user by username');
    }
  }

  async existsByEmailOrUsername(email: string, username: string): Promise<boolean> {
    try {
      const existingUser = await UserModel.findOne({
        $or: [{ email }, { username }]
      });
      return !!existingUser;
    } catch (error) {
      throw new Error('Failed to check if user exists');
    }
  }

  private mapDocumentToEntity(doc: IUserDocument): UserEntity {
    return new UserEntity(
      doc._id.toString(),
      doc.username,
      doc.email,
      doc.password,
      doc.createdAt,
      doc.updatedAt
    );
  }
}