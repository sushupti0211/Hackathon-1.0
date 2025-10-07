import { useState, useEffect } from 'react';
import { Pet } from '../types/pet';
import { PetStats } from './PetStats';
import { MiniGame } from './MiniGame';
import { Utensils, Heart, Gamepad2, Moon, Trash2, Calendar } from 'lucide-react';
import { feedPet, playWithPet, petThePet, restPet, updatePetStats, getMoodEmoji, getMoodText } from '../utils/petLogic';
import { animalOptions } from '../data/animals';

interface PetDisplayProps {
  pet: Pet;
  onUpdatePet: (pet: Pet) => void;
  onDeletePet: () => void;
}

export function PetDisplay({ pet, onUpdatePet, onDeletePet }: PetDisplayProps) {
  const [currentPet, setCurrentPet] = useState(pet);
  const [showGame, setShowGame] = useState(false);
  const [bounce, setBounce] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = updatePetStats(currentPet);
      setCurrentPet(updated);
      onUpdatePet(updated);
    }, 30000);

    return () => clearInterval(interval);
  }, [currentPet]);

  useEffect(() => {
    const updated = updatePetStats(pet);
    setCurrentPet(updated);
    onUpdatePet(updated);
  }, []);

  const handleFeed = () => {
    const updated = feedPet(currentPet);
    setCurrentPet(updated);
    onUpdatePet(updated);
    triggerBounce();
  };

  const handlePlay = () => {
    if (currentPet.energy < 15) {
      alert('Your pet is too tired to play! Let them rest first.');
      return;
    }
    const updated = playWithPet(currentPet);
    setCurrentPet(updated);
    onUpdatePet(updated);
    triggerBounce();
  };

  const handlePet = () => {
    const updated = petThePet(currentPet);
    setCurrentPet(updated);
    onUpdatePet(updated);
    triggerBounce();
  };

  const handleRest = () => {
    const updated = restPet(currentPet);
    setCurrentPet(updated);
    onUpdatePet(updated);
  };

  const handleGameComplete = (_score: number) => {
    const updated = playWithPet(currentPet);
    setCurrentPet(updated);
    onUpdatePet(updated);
    setShowGame(false);
  };

  const triggerBounce = () => {
    setBounce(true);
    setTimeout(() => setBounce(false), 600);
  };

  const animalEmoji = animalOptions.find(a => a.type === currentPet.animalType)?.emoji || '🐾';
  const moodEmoji = getMoodEmoji(currentPet);
  const moodText = getMoodText(currentPet);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{currentPet.name}</h1>
              <p className="text-gray-600 flex items-center gap-2">
                <Calendar size={16} />
                {currentPet.ageDays} days old
              </p>
            </div>
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"
            >
              <Trash2 size={20} />
            </button>
          </div>

          <div className="flex flex-col items-center mb-8">
            <div
              onClick={handlePet}
              className={`text-9xl cursor-pointer transition-all hover:scale-110 ${
                bounce ? 'animate-bounce' : ''
              }`}
            >
              {animalEmoji}
            </div>
            <div className="mt-4 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full">
              <span className="text-3xl mr-2">{moodEmoji}</span>
              <span className="text-xl font-semibold text-gray-700">{moodText}</span>
            </div>
          </div>

          <PetStats pet={currentPet} />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <button
              onClick={handleFeed}
              className="flex flex-col items-center gap-2 bg-gradient-to-br from-orange-400 to-orange-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg transition-all hover:scale-105"
            >
              <Utensils size={24} />
              <span>Feed</span>
            </button>

            <button
              onClick={handlePlay}
              disabled={currentPet.energy < 15}
              className="flex flex-col items-center gap-2 bg-gradient-to-br from-green-400 to-green-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Heart size={24} />
              <span>Play</span>
            </button>

            <button
              onClick={() => setShowGame(true)}
              disabled={currentPet.energy < 20}
              className="flex flex-col items-center gap-2 bg-gradient-to-br from-purple-400 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Gamepad2 size={24} />
              <span>Games</span>
            </button>

            <button
              onClick={handleRest}
              className="flex flex-col items-center gap-2 bg-gradient-to-br from-blue-400 to-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg transition-all hover:scale-105"
            >
              <Moon size={24} />
              <span>Rest</span>
            </button>
          </div>
        </div>

        {currentPet.health < 50 && (
          <div className="bg-red-100 border-2 border-red-400 rounded-xl p-4 mb-6">
            <p className="text-red-800 font-semibold text-center">
              Warning: Your pet's health is low! Make sure to feed them and keep them happy.
            </p>
          </div>
        )}
      </div>

      {showGame && (
        <MiniGame
          onClose={() => setShowGame(false)}
          onGameComplete={handleGameComplete}
          petEmoji={animalEmoji}
        />
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Delete Pet?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete {currentPet.name}? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-xl hover:bg-gray-400 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDeletePet();
                  setShowDeleteConfirm(false);
                }}
                className="flex-1 bg-red-500 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-600 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
