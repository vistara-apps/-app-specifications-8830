import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface ActionButtonsProps {
  onAction: (action: string, amount?: number) => void;
  currentBet: number;
  playerChips: number;
  minRaise: number;
  selectedAction: string | null;
}

export function ActionButtons({ 
  onAction, 
  currentBet, 
  playerChips, 
  minRaise,
  selectedAction 
}: ActionButtonsProps) {
  const [betAmount, setBetAmount] = useState(minRaise);
  const [showBetSlider, setShowBetSlider] = useState(false);

  const canCheck = currentBet === 0;
  const canCall = currentBet > 0 && currentBet <= playerChips;
  const callAmount = Math.min(currentBet, playerChips);

  const handleBetRaise = () => {
    if (showBetSlider) {
      onAction(currentBet === 0 ? 'bet' : 'raise', betAmount);
      setShowBetSlider(false);
    } else {
      setShowBetSlider(true);
    }
  };

  const adjustBetAmount = (delta: number) => {
    const newAmount = Math.max(minRaise, Math.min(playerChips, betAmount + delta));
    setBetAmount(newAmount);
  };

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card">
      {/* Bet Amount Slider */}
      {showBetSlider && (
        <div className="mb-4 p-3 bg-bg rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-300">
              {currentBet === 0 ? 'Bet' : 'Raise'} Amount
            </span>
            <span className="text-primary font-semibold">
              {betAmount.toLocaleString()} b402
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => adjustBetAmount(-minRaise)}
              className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            
            <input
              type="range"
              min={minRaise}
              max={playerChips}
              value={betAmount}
              onChange={(e) => setBetAmount(Number(e.target.value))}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            
            <button
              onClick={() => adjustBetAmount(minRaise)}
              className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Min: {minRaise.toLocaleString()}</span>
            <span>Max: {playerChips.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        {/* Fold */}
        <button
          onClick={() => onAction('fold')}
          disabled={selectedAction !== null}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selectedAction === 'fold' 
              ? 'bg-error text-white' 
              : 'bg-gray-700 text-gray-300 hover:bg-error hover:text-white'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          Fold
        </button>

        {/* Check/Call */}
        {canCheck ? (
          <button
            onClick={() => onAction('check')}
            disabled={selectedAction !== null}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedAction === 'check'
                ? 'bg-success text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-success hover:text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            Check
          </button>
        ) : canCall ? (
          <button
            onClick={() => onAction('call', callAmount)}
            disabled={selectedAction !== null}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedAction === 'call'
                ? 'bg-success text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-success hover:text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            Call {callAmount.toLocaleString()}
          </button>
        ) : null}

        {/* Bet/Raise */}
        <button
          onClick={handleBetRaise}
          disabled={selectedAction !== null || playerChips < minRaise}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selectedAction === 'bet' || selectedAction === 'raise'
              ? 'bg-primary text-text-dark'
              : showBetSlider
              ? 'bg-primary text-text-dark'
              : 'bg-gray-700 text-gray-300 hover:bg-primary hover:text-text-dark'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {showBetSlider 
            ? `${currentBet === 0 ? 'Bet' : 'Raise'} ${betAmount.toLocaleString()}`
            : currentBet === 0 ? 'Bet' : 'Raise'
          }
        </button>

        {/* All-in */}
        <button
          onClick={() => onAction('all-in', playerChips)}
          disabled={selectedAction !== null}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selectedAction === 'all-in'
              ? 'bg-accent text-text-dark'
              : 'bg-gray-700 text-gray-300 hover:bg-accent hover:text-text-dark'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          All-in
        </button>
      </div>

      {/* Quick Bet Buttons */}
      {showBetSlider && (
        <div className="flex space-x-2 mt-2">
          <button
            onClick={() => setBetAmount(Math.floor(playerChips * 0.25))}
            className="px-2 py-1 text-xs bg-gray-700 rounded hover:bg-gray-600 transition-colors"
          >
            1/4 Pot
          </button>
          <button
            onClick={() => setBetAmount(Math.floor(playerChips * 0.5))}
            className="px-2 py-1 text-xs bg-gray-700 rounded hover:bg-gray-600 transition-colors"
          >
            1/2 Pot
          </button>
          <button
            onClick={() => setBetAmount(Math.floor(playerChips * 0.75))}
            className="px-2 py-1 text-xs bg-gray-700 rounded hover:bg-gray-600 transition-colors"
          >
            3/4 Pot
          </button>
          <button
            onClick={() => setBetAmount(playerChips)}
            className="px-2 py-1 text-xs bg-gray-700 rounded hover:bg-gray-600 transition-colors"
          >
            All-in
          </button>
        </div>
      )}
    </div>
  );
}