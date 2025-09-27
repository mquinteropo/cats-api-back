import { ImageEntity } from '../../../src/domain/entities/Image.entity';

describe('ImageEntity', () => {
  describe('Constructor and Validation', () => {
    test('should create a valid image entity with all properties', () => {
      // Arrange
      const imageData = {
        id: 'img123',
        url: 'https://example.com/cat-image.jpg',
        breedId: 'abys',
        width: 800,
        height: 600
      };

      // Act
      const image = new ImageEntity(
        imageData.id,
        imageData.url,
        imageData.breedId,
        imageData.width,
        imageData.height
      );

      // Assert
      expect(image.id).toBe(imageData.id);
      expect(image.url).toBe(imageData.url);
      expect(image.breedId).toBe(imageData.breedId);
      expect(image.width).toBe(imageData.width);
      expect(image.height).toBe(imageData.height);
    });

    test('should create image entity with minimal required properties', () => {
      // Act
      const image = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys');

      // Assert
      expect(image.id).toBe('img123');
      expect(image.url).toBe('https://example.com/cat.jpg');
      expect(image.breedId).toBe('abys');
      expect(image.width).toBeUndefined();
      expect(image.height).toBeUndefined();
    });

    test('should throw error for invalid URL format', () => {
      // Act & Assert
      expect(() => {
        new ImageEntity('img123', 'invalid-url', 'abys');
      }).toThrow('Invalid image URL format');
    });

    test('should accept valid URL formats', () => {
      const validUrls = [
        'https://example.com/image.jpg',
        'http://test.com/photo.png',
        'https://cdn.example.com/images/cat-photo.webp',
        'https://api.thecatapi.com/v1/images/abc123.jpg'
      ];

      validUrls.forEach(url => {
        expect(() => {
          new ImageEntity('img123', url, 'abys');
        }).not.toThrow();
      });
    });

    // Note: ImageEntity solo valida URL, no valida ID o breedId vacíos
    test('should create image with empty id or breedId if needed', () => {
      // Act & Assert - La entidad acepta IDs vacíos
      expect(() => {
        new ImageEntity('', 'https://example.com/cat.jpg', 'abys');
      }).not.toThrow();
      
      expect(() => {
        new ImageEntity('img123', 'https://example.com/cat.jpg', '');
      }).not.toThrow();
    });
  });

  describe('Domain Methods', () => {
    let image: ImageEntity;

    beforeEach(() => {
      image = new ImageEntity(
        'img123',
        'https://example.com/cat-image.jpg',
        'abys',
        1920,
        1080
      );
    });

    test('getAspectRatio should return correct aspect ratio', () => {
      // Act
      const aspectRatio = image.getAspectRatio();

      // Assert
      expect(aspectRatio).toBeCloseTo(1.78); // 1920/1080 ≈ 1.78
    });

    test('getAspectRatio should return null when dimensions are undefined', () => {
      // Arrange
      const imageWithoutDimensions = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys');

      // Act
      const aspectRatio = imageWithoutDimensions.getAspectRatio();

      // Assert
      expect(aspectRatio).toBeNull();
    });

    test('getAspectRatio should return null when width or height is 0', () => {
      // Arrange
      const imageWithZeroHeight = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys', 800, 0);

      // Act
      const aspectRatio = imageWithZeroHeight.getAspectRatio();

      // Assert
      expect(aspectRatio).toBeNull();
    });

    test('isHighResolution should return true for HD images', () => {
      // Act & Assert (using beforeEach image: 1920x1080)
      expect(image.isHighResolution()).toBe(true);
    });

    test('isHighResolution should return false for low resolution images', () => {
      // Arrange
      const lowResImage = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys', 800, 600);

      // Act & Assert
      expect(lowResImage.isHighResolution()).toBe(false);
    });

    test('isHighResolution should return false when dimensions are undefined', () => {
      // Arrange
      const imageWithoutDimensions = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys');

      // Act & Assert
      expect(imageWithoutDimensions.isHighResolution()).toBe(false);
    });

    test('isSquareFormat should return true for square-ish images', () => {
      // Arrange
      const squareImage = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys', 500, 500);

      // Act & Assert
      expect(squareImage.isSquareFormat()).toBe(true);
    });

    test('isSquareFormat should return true for nearly square images', () => {
      // Arrange (within 0.1 tolerance)
      const nearlySquareImage = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys', 500, 490);

      // Act & Assert
      expect(nearlySquareImage.isSquareFormat()).toBe(true);
    });

    test('isSquareFormat should return false for landscape images', () => {
      // Act & Assert (using beforeEach image: 1920x1080)
      expect(image.isSquareFormat()).toBe(false);
    });

    test('isSquareFormat should return false when dimensions are undefined', () => {
      // Arrange
      const imageWithoutDimensions = new ImageEntity('img123', 'https://example.com/cat.jpg', 'abys');

      // Act & Assert
      expect(imageWithoutDimensions.isSquareFormat()).toBe(false);
    });
  });
});