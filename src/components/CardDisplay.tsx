import React from 'react';

interface CardDisplayProps {
  card: string;
  size?: 'sm' | 'md' | 'lg';
  isPlaceholder?: boolean;
}

export function CardDisplay({ card, size = 'md', isPlaceholder = false }: CardDisplayProps) {
  const sizeClasses = {
    sm: 'w-8 h-12',
    md: 'w-12 h-16',
    lg: 'w-16 h-24'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  if (isPlaceholder) {
    return (
      <div className={`${sizeClasses[size]} border-2 border-dashed border-gray-600 rounded-lg bg-gray-800/30`}>
      </div>
    );
  }

  if (card === 'back') {
    return (
      <div className={`${sizeClasses[size]} card-back rounded-lg border border-blue-400 flex items-center justify-center`}>
        <div className="text-white text-xs font-bold">♠♥</div>
      </div>
    );
  }

  // Parse card (e.g., "AS" = Ace of Spades)
  const value = card.slice(0, -1);
  const suit = card.slice(-1);
  
  const suitSymbols: { [key: string]: string } = {
    'S': '♠',
    'H': '♥',
    'D': '♦',
    'C': '♣'
  };

  const isRed = suit === 'H' || suit === 'D';

  return (
    <div className={`${sizeClasses[size]} bg-white rounded-lg border border-gray-300 flex flex-col justify-between p-1 shadow-lg`}>
      <div className={`${textSizeClasses[size]} font-bold ${isRed ? 'text-red-600' : 'text-black'}`}>
        <div>{value}</div>
        <div>{suitSymbols[suit]}</div>
      </div>
      <div className={`${textSizeClasses[size]} font-bold ${isRed ? 'text-red-600' : 'text-black'} transform rotate-180 self-end`}>
        <div>{value}</div>
        <div>{suitSymbols[suit]}</div>
      </div>
    </div>
  );
}