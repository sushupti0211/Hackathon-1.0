import { Pet } from '../types/pet';

const HUNGER_INCREASE_PER_HOUR = 8;
const HAPPINESS_DECREASE_PER_HOUR = 5;
const ENERGY_DECREASE_PER_HOUR = 6;

export function updatePetStats(pet: Pet): Pet {
  const now = Date.now();
  const hoursSinceLastFed = (now - pet.lastFed) / (1000 * 60 * 60);
  const hoursSinceLastPlayed = (now - pet.lastPlayed) / (1000 * 60 * 60);

  const newHunger = Math.min(100, pet.hunger + (hoursSinceLastFed * HUNGER_INCREASE_PER_HOUR));
  const newHappiness = Math.max(0, pet.happiness - (hoursSinceLastPlayed * HAPPINESS_DECREASE_PER_HOUR));
  const newEnergy = Math.max(0, pet.energy - (hoursSinceLastPlayed * ENERGY_DECREASE_PER_HOUR));

  let newHealth = pet.health;
  if (newHunger > 80) {
    newHealth = Math.max(0, newHealth - 5);
  }
  if (newHappiness < 20) {
    newHealth = Math.max(0, newHealth - 3);
  }

  const daysSinceCreation = Math.floor((now - pet.createdAt) / (1000 * 60 * 60 * 24));

  return {
    ...pet,
    hunger: Math.round(newHunger),
    happiness: Math.round(newHappiness),
    energy: Math.round(newEnergy),
    health: Math.round(newHealth),
    ageDays: daysSinceCreation,
  };
}

export function feedPet(pet: Pet): Pet {
  const now = Date.now();
  return {
    ...pet,
    hunger: Math.max(0, pet.hunger - 30),
    health: Math.min(100, pet.health + 5),
    lastFed: now,
  };
}

export function playWithPet(pet: Pet): Pet {
  const now = Date.now();
  return {
    ...pet,
    happiness: Math.min(100, pet.happiness + 20),
    energy: Math.max(0, pet.energy - 15),
    hunger: Math.min(100, pet.hunger + 10),
    lastPlayed: now,
  };
}

export function petThePet(pet: Pet): Pet {
  return {
    ...pet,
    happiness: Math.min(100, pet.happiness + 10),
  };
}

export function restPet(pet: Pet): Pet {
  return {
    ...pet,
    energy: Math.min(100, pet.energy + 40),
    health: Math.min(100, pet.health + 5),
  };
}

export function getMoodEmoji(pet: Pet): string {
  if (pet.health < 30) return '😵';
  if (pet.hunger > 70) return '😫';
  if (pet.happiness < 30) return '😢';
  if (pet.energy < 20) return '😴';
  if (pet.happiness > 80 && pet.health > 80) return '😄';
  if (pet.happiness > 60) return '😊';
  return '😐';
}

export function getMoodText(pet: Pet): string {
  if (pet.health < 30) return 'Very Sick';
  if (pet.hunger > 70) return 'Starving';
  if (pet.happiness < 30) return 'Sad';
  if (pet.energy < 20) return 'Exhausted';
  if (pet.happiness > 80 && pet.health > 80) return 'Thriving';
  if (pet.happiness > 60) return 'Happy';
  return 'Okay';
}

export function getStatColor(value: number): string {
  if (value >= 70) return 'bg-green-500';
  if (value >= 40) return 'bg-yellow-500';
  return 'bg-red-500';
}
