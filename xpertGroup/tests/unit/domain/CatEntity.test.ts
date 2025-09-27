import { CatEntity } from '../../../src/domain/entities/Cat.entity';

describe('CatEntity', () => {
  describe('Constructor and Validation', () => {
    test('should create a valid cat entity with all properties', () => {
      // Arrange
      const catData = {
        id: 'abys',
        name: 'Abyssinian',
        origin: 'Ethiopia',
        description: 'A beautiful cat breed',
        temperament: 'Active, Energetic, Independent',
        lifeSpan: '14 - 15 years',
        weight: { imperial: '7 - 10 lbs', metric: '3 - 5 kg' },
        characteristics: {
          adaptability: 5,
          affectionLevel: 5,
          childFriendly: 3
        }
      };

      // Act
      const cat = new CatEntity(
        catData.id,
        catData.name,
        catData.origin,
        catData.description,
        catData.temperament,
        catData.lifeSpan,
        catData.weight,
        catData.characteristics
      );

      // Assert
      expect(cat.id).toBe(catData.id);
      expect(cat.name).toBe(catData.name);
      expect(cat.origin).toBe(catData.origin);
      expect(cat.description).toBe(catData.description);
      expect(cat.temperament).toBe(catData.temperament);
      expect(cat.lifeSpan).toBe(catData.lifeSpan);
      expect(cat.weight).toEqual(catData.weight);
      expect(cat.characteristics).toEqual(catData.characteristics);
    });

    test('should create cat entity with minimal required properties', () => {
      // Act
      const cat = new CatEntity(
        'test', 
        'Test Cat', 
        'Unknown', 
        'Test description', 
        'Friendly', 
        '10-12 years',
        { imperial: '8-12 lbs', metric: '4-5 kg' }
      );

      // Assert
      expect(cat.id).toBe('test');
      expect(cat.name).toBe('Test Cat');
      expect(cat.origin).toBe('Unknown');
      expect(cat.description).toBe('Test description');
      expect(cat.temperament).toBe('Friendly');
      expect(cat.lifeSpan).toBe('10-12 years');
      expect(cat.weight).toEqual({ imperial: '8-12 lbs', metric: '4-5 kg' });
    });

    // Note: CatEntity no tiene validaciones de ID o nombre vacío en el constructor
    // Solo valida a través de sus métodos de dominio
    test('should create cat with empty values if needed', () => {
      // Act & Assert - La entidad acepta valores vacíos
      expect(() => {
        new CatEntity('', 'Test Cat', 'Origin', 'Description', 'Temperament', 'Life', 
          { imperial: '5 lbs', metric: '2 kg' });
      }).not.toThrow();
      
      expect(() => {
        new CatEntity('test', '', 'Origin', 'Description', 'Temperament', 'Life', 
          { imperial: '5 lbs', metric: '2 kg' });
      }).not.toThrow();
    });
  });

  describe('Domain Methods', () => {
    let cat: CatEntity;

    beforeEach(() => {
      cat = new CatEntity(
        'abys',
        'Abyssinian',
        'Ethiopia',
        'Active and playful breed',
        'Active, Energetic, Independent, Intelligent, Gentle',
        '14 - 15 years',
        { imperial: '7 - 10 lbs', metric: '3 - 5 kg' },
        {
          adaptability: 5,
          affectionLevel: 5,
          childFriendly: 4,
          grooming: 2,
          healthIssues: 0,
          energyLevel: 5
        }
      );
    });

    test('isRareBreed should return true when health issues is 0', () => {
      // Act & Assert
      expect(cat.isRareBreed()).toBe(true);
    });

    test('isRareBreed should return false when health issues > 0', () => {
      // Arrange
      const normalCat = new CatEntity('test', 'Test', 'Origin', 'Description', 'Friendly', 'Life', 
        { imperial: '5 lbs', metric: '2 kg' },
        { healthIssues: 2 });

      // Act & Assert
      expect(normalCat.isRareBreed()).toBe(false);
    });

    test('getCareLevel should return Low for low maintenance cats', () => {
      // Arrange
      const lowMaintenanceCat = new CatEntity('test', 'Easy Cat', 'Origin', 'Description', 'Calm', 'Life', 
        { imperial: '5 lbs', metric: '2 kg' },
        { grooming: 1, healthIssues: 1 });

      // Act & Assert
      expect(lowMaintenanceCat.getCareLevel()).toBe('Low');
    });

    test('getCareLevel should return Medium for moderate care cats', () => {
      // Arrange
      const moderateCat = new CatEntity('test', 'Moderate Cat', 'Origin', 'Description', 'Calm', 'Life', 
        { imperial: '5 lbs', metric: '2 kg' },
        { grooming: 2, healthIssues: 2 });

      // Act & Assert
      expect(moderateCat.getCareLevel()).toBe('Medium');
    });

    test('getCareLevel should return High for high maintenance cats', () => {
      // Arrange
      const highMaintenanceCat = new CatEntity('test', 'High Maintenance Cat', 'Origin', 'Description', 'Demanding', 'Life', 
        { imperial: '5 lbs', metric: '2 kg' },
        { grooming: 5, healthIssues: 5 });

      // Act & Assert
      expect(highMaintenanceCat.getCareLevel()).toBe('High');
    });

    test('isFamilyFriendly should return true for family-friendly cats', () => {
      // Act & Assert (using beforeEach cat with childFriendly: 4, affectionLevel: 5)
      expect(cat.isFamilyFriendly()).toBe(true);
    });

    test('isFamilyFriendly should return false for non-family-friendly cats', () => {
      // Arrange
      const unfriendlyCat = new CatEntity('test', 'Unfriendly Cat', 'Origin', 'Description', 'Aloof', 'Life', 
        { imperial: '5 lbs', metric: '2 kg' },
        { childFriendly: 1, affectionLevel: 2 });

      // Act & Assert
      expect(unfriendlyCat.isFamilyFriendly()).toBe(false);
    });
  });
});