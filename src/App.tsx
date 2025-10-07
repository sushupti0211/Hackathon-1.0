import { useState, useEffect } from 'react';
import { PetSelection } from './components/PetSelection';
import { PetDisplay } from './components/PetDisplay';
import { Pet } from './types/pet';

function App() {
  const [pet, setPet] = useState<Pet | null>(null);

  useEffect(() => {
    const savedPet = localStorage.getItem('pixelPet');
    if (savedPet) {
      setPet(JSON.parse(savedPet));
    }
  }, []);

  const handleCreatePet = (name: string, animalType: string) => {
    const newPet: Pet = {
      id: crypto.randomUUID(),
      name,
      animalType,
      hunger: 20,
      happiness: 100,
      energy: 100,
      health: 100,
      ageDays: 0,
      lastFed: Date.now(),
      lastPlayed: Date.now(),
      createdAt: Date.now(),
    };

    setPet(newPet);
    localStorage.setItem('pixelPet', JSON.stringify(newPet));
  };

  const handleUpdatePet = (updatedPet: Pet) => {
    setPet(updatedPet);
    localStorage.setItem('pixelPet', JSON.stringify(updatedPet));
  };

  const handleDeletePet = () => {
    setPet(null);
    localStorage.removeItem('pixelPet');
  };

  if (!pet) {
    return <PetSelection onCreatePet={handleCreatePet} />;
  }

  return <PetDisplay pet={pet} onUpdatePet={handleUpdatePet} onDeletePet={handleDeletePet} />;
}

export default App;
