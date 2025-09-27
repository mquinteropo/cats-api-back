// DTOs para entidades de gatos
export interface CatResponseDto {
  id: string;
  name: string;
  origin: string;
  description: string;
  temperament: string;
  lifeSpan: string;
  weight: {
    imperial: string;
    metric: string;
  };
  characteristics?: {
    adaptability?: number;
    affectionLevel?: number;
    childFriendly?: number;
    dogFriendly?: number;
    energyLevel?: number;
    grooming?: number;
    healthIssues?: number;
    intelligence?: number;
    sheddingLevel?: number;
    socialNeeds?: number;
    strangerFriendly?: number;
    vocalisation?: number;
  };
  urls?: {
    cfaUrl?: string;
    vetstreetUrl?: string;
    vcahospitalsUrl?: string;
    wikipediaUrl?: string;
  };
}

export interface ImageResponseDto {
  id: string;
  url: string;
  breedId: string;
  width?: number;
  height?: number;
}