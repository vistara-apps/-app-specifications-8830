import React from 'react';
import { CardDisplay } from './CardDisplay';

interface CommunityCardsProps {
  cards: string[];
}

export function CommunityCards({ cards }: CommunityCardsProps) {
  // Show 5 card slots, with placeholders for unrevealed cards
  const displayCards = [...cards];
  while (displayCards.length < 5) {
    displayCards.push('placeholder');
  }

  return (
    <div className="flex space-x-2 justify-center">
      {displayCards.map((card, index) => (
        <CardDisplay 
          key={index} 
          card={card} 
          size="md"
          isPlaceholder={card === 'placeholder'}
        />
      ))}
    </div>
  );
}