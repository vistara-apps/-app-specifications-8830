import React from 'react';
import { CardDisplay } from './CardDisplay';
import { User } from 'lucide-react';

interface Player {
  address: string;
  nickname: string;
  avatar?: string;
}

interface PlayerSeatProps {
  position: number;
  player: Player | null;
  chips: number;
  cards: string[];
  isDealer: boolean;
  isCurrentTurn: boolean;
  isHero: boolean;
  lastAction?: string;
  totalSeats: number;
}

export function PlayerSeat({ 
  position, 
  player, 
  chips, 
  cards, 
  isDealer, 
  isCurrentTurn, 
  isHero,
  lastAction,
  totalSeats 
}: PlayerSeatProps) {
  
  // Calculate position around the elliptical table
  const angle = (position * 360) / totalSeats;
  const radians = (angle * Math.PI) / 180;
  const radiusX = 350; // Horizontal radius
  const radiusY = 150; // Vertical radius
  
  const x = Math.cos(radians) * radiusX;
  const y = Math.sin(radians) * radiusY;

  const seatStyle = {
    position: 'absolute' as const,
    left: `calc(50% + ${x}px)`,
    top: `calc(50% + ${y}px)`,
    transform: 'translate(-50%, -50%)',
  };

  if (!player) {
    return (
      <div style={seatStyle} className="w-20 h-20">
        <div className="w-full h-full border-2 border-dashed border-gray-600 rounded-full flex items-center justify-center bg-gray-800/50">
          <User className="w-8 h-8 text-gray-600" />
        </div>
        <div className="text-center mt-2 text-xs text-gray-500">Empty</div>
      </div>
    );
  }

  return (
    <div style={seatStyle} className="w-24 h-24">
      {/* Player Avatar */}
      <div className={`relative w-full h-full rounded-full border-4 ${
        isCurrentTurn ? 'border-primary animate-pulse' : 
        isHero ? 'border-accent' : 'border-gray-600'
      } bg-surface flex items-center justify-center overflow-hidden`}>
        
        {player.avatar ? (
          <img src={player.avatar} alt={player.nickname} className="w-full h-full object-cover" />
        ) : (
          <User className="w-8 h-8 text-gray-400" />
        )}
        
        {/* Dealer Button */}
        {isDealer && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-black font-bold text-xs">
            D
          </div>
        )}
      </div>

      {/* Player Info */}
      <div className="text-center mt-2">
        <div className="text-xs font-medium truncate max-w-24">
          {player.nickname}
        </div>
        <div className="text-xs text-primary font-semibold">
          {chips.toLocaleString()} b402
        </div>
        {lastAction && (
          <div className="text-xs text-gray-400 capitalize">
            {lastAction}
          </div>
        )}
      </div>

      {/* Player Cards */}
      {cards.length > 0 && (
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex space-x-1">
            {cards.map((card, index) => (
              <CardDisplay 
                key={index} 
                card={isHero ? card : 'back'} 
                size="sm"
              />
            ))}
          </div>
        </div>
      )}

      {/* Turn Indicator */}
      {isCurrentTurn && (
        <div className="absolute inset-0 rounded-full border-4 border-primary animate-pulse-slow"></div>
      )}
    </div>
  );
}