import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface MiniGameProps {
  onClose: () => void;
  onGameComplete: (score: number) => void;
  petEmoji: string;
}

export function MiniGame({ onClose, onGameComplete, petEmoji }: MiniGameProps) {
  const [gameType, setGameType] = useState<'memory' | 'reaction' | null>(null);

  if (!gameType) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Choose a Game</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setGameType('memory')}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg transition-all"
            >
              Memory Match
            </button>
            <button
              onClick={() => setGameType('reaction')}
              className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold py-4 px-6 rounded-xl hover:shadow-lg transition-all"
            >
              Reaction Speed
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameType === 'memory') {
    return <MemoryGame onClose={onClose} onGameComplete={onGameComplete} petEmoji={petEmoji} />;
  }

  return <ReactionGame onClose={onClose} onGameComplete={onGameComplete} petEmoji={petEmoji} />;
}

function MemoryGame({ onClose, onGameComplete, petEmoji }: MiniGameProps) {
  const emojis = ['🍎', '🍌', '🍇', '🍓', '🍊', '🍉'];
  const [cards, setCards] = useState<Array<{ id: number; emoji: string; flipped: boolean; matched: boolean }>>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    const shuffledEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, id) => ({ id, emoji, flipped: false, matched: false }));
    setCards(shuffledEmojis);
  }, []);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      setMoves(moves + 1);
      const [first, second] = flippedIndices;

      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          setCards(cards.map((card, idx) =>
            idx === first || idx === second ? { ...card, matched: true } : card
          ));
          setMatches(matches + 1);
          setFlippedIndices([]);

          if (matches + 1 === emojis.length) {
            const score = Math.max(0, 100 - moves * 5);
            setTimeout(() => onGameComplete(score), 500);
          }
        }, 500);
      } else {
        setTimeout(() => {
          setCards(cards.map((card, idx) =>
            idx === first || idx === second ? { ...card, flipped: false } : card
          ));
          setFlippedIndices([]);
        }, 1000);
      }
    }
  }, [flippedIndices]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched) return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);
    setFlippedIndices([...flippedIndices, index]);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-lg w-full">
        <div className="flex justify-between items-center mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-800">Memory Match</h2>
              <span className="text-2xl">{petEmoji}</span>
            </div>
            <p className="text-gray-600">Moves: {moves}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(index)}
              className={`aspect-square rounded-lg text-4xl font-bold transition-all ${
                card.flipped || card.matched
                  ? 'bg-gradient-to-br from-purple-400 to-pink-400'
                  : 'bg-gradient-to-br from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500'
              }`}
            >
              {(card.flipped || card.matched) && card.emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReactionGame({ onClose, onGameComplete, petEmoji }: MiniGameProps) {
  const [stage, setStage] = useState<'waiting' | 'ready' | 'go' | 'early' | 'finished'>('waiting');
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(0);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    if (stage === 'waiting') {
      const delay = Math.random() * 3000 + 2000;
      const timer = setTimeout(() => {
        setStage('go');
        setStartTime(Date.now());
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [stage, attempts]);

  const handleClick = () => {
    if (stage === 'waiting') {
      setStage('early');
      return;
    }

    if (stage === 'go') {
      const time = Date.now() - startTime;
      setReactionTime(time);
      setStage('finished');

      const score = Math.max(0, 100 - Math.floor(time / 10));
      setTimeout(() => onGameComplete(score), 1500);
    }

    if (stage === 'early') {
      setStage('waiting');
      setAttempts(attempts + 1);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Reaction Speed</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <button
          onClick={handleClick}
          className={`w-full aspect-square rounded-2xl text-6xl font-bold transition-all flex items-center justify-center ${
            stage === 'waiting'
              ? 'bg-gradient-to-br from-red-400 to-red-600'
              : stage === 'go'
              ? 'bg-gradient-to-br from-green-400 to-green-600'
              : stage === 'early'
              ? 'bg-gradient-to-br from-orange-400 to-orange-600'
              : 'bg-gradient-to-br from-blue-400 to-blue-600'
          }`}
        >
          <div className="text-center">
            {stage === 'waiting' && (
              <div>
                <div className="text-white mb-2">Wait...</div>
                <div className="text-2xl">{petEmoji}</div>
              </div>
            )}
            {stage === 'go' && (
              <div>
                <div className="text-white mb-2">Click Now!</div>
                <div className="text-2xl">{petEmoji}</div>
              </div>
            )}
            {stage === 'early' && (
              <div>
                <div className="text-white text-xl mb-2">Too Early!</div>
                <div className="text-sm text-white">Try Again</div>
              </div>
            )}
            {stage === 'finished' && (
              <div>
                <div className="text-white text-xl mb-2">{reactionTime}ms</div>
                <div className="text-2xl">{petEmoji}</div>
              </div>
            )}
          </div>
        </button>

        <p className="text-center text-gray-600 mt-4">
          {stage === 'waiting' || stage === 'go' ? 'Click when it turns green!' : 'Great job!'}
        </p>
      </div>
    </div>
  );
}
