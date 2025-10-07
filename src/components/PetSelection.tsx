import { useState } from 'react';
import { animalOptions } from '../data/animals';
import { Search } from 'lucide-react';

interface PetSelectionProps {
  onCreatePet: (name: string, animalType: string, emoji: string) => void;
}

export function PetSelection({ onCreatePet }: PetSelectionProps) {
  const [selectedAnimal, setSelectedAnimal] = useState<string>('');
  const [petName, setPetName] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredAnimals = animalOptions.filter(animal =>
    animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    animal.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    if (petName.trim() && selectedAnimal) {
      const animal = animalOptions.find(a => a.type === selectedAnimal);
      if (animal) {
        onCreatePet(petName.trim(), selectedAnimal, animal.emoji);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">Pixel Pets</h1>
          <p className="text-gray-600 text-lg">Choose your virtual companion</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6">
          <label className="block mb-4">
            <span className="text-gray-700 font-semibold text-lg mb-2 block">Name Your Pet</span>
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Enter a name..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg"
              maxLength={20}
            />
          </label>

          <div className="mb-4">
            <span className="text-gray-700 font-semibold text-lg mb-2 block">Choose Your Animal</span>
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search animals..."
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 max-h-96 overflow-y-auto p-2">
            {filteredAnimals.map((animal) => (
              <button
                key={animal.type}
                onClick={() => setSelectedAnimal(animal.type)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all hover:scale-110 ${
                  selectedAnimal === animal.type
                    ? 'bg-blue-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <span className="text-3xl mb-1">{animal.emoji}</span>
                <span className="text-xs font-medium text-center">{animal.name}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleCreate}
          disabled={!petName.trim() || !selectedAnimal}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-4 px-6 rounded-xl text-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
        >
          Create My Pet
        </button>
      </div>
    </div>
  );
}
