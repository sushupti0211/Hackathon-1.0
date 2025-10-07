export interface Pet {
  id: string;
  name: string;
  animalType: string;
  hunger: number;
  happiness: number;
  energy: number;
  health: number;
  ageDays: number;
  lastFed: number;
  lastPlayed: number;
  createdAt: number;
}

export interface Interaction {
  id: string;
  petId: string;
  interactionType: 'feed' | 'play' | 'game' | 'pet';
  gameType?: string;
  score?: number;
  createdAt: number;
}

export interface AnimalOption {
  type: string;
  emoji: string;
  name: string;
}
