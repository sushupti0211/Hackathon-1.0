import { Pet } from '../types/pet';
import { Heart, Utensils, Zap, Sparkles } from 'lucide-react';
import { getStatColor } from '../utils/petLogic';

interface PetStatsProps {
  pet: Pet;
}

export function PetStats({ pet }: PetStatsProps) {
  const stats = [
    { label: 'Health', value: pet.health, icon: Heart, color: 'text-red-500' },
    { label: 'Hunger', value: 100 - pet.hunger, icon: Utensils, color: 'text-orange-500', inverted: true },
    { label: 'Happiness', value: pet.happiness, icon: Sparkles, color: 'text-yellow-500' },
    { label: 'Energy', value: pet.energy, icon: Zap, color: 'text-blue-500' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const displayValue = stat.inverted ? 100 - pet.hunger : stat.value;

        return (
          <div key={stat.label} className="bg-white rounded-xl p-4 shadow-md">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon className={stat.color} size={20} />
                <span className="font-semibold text-gray-700">{stat.label}</span>
              </div>
              <span className="text-lg font-bold text-gray-800">{displayValue}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${getStatColor(displayValue)}`}
                style={{ width: `${displayValue}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
