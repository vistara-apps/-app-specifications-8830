import React, { useState, useEffect } from 'react';
import { PlayerSeat } from './PlayerSeat';
import { ActionButtons } from './ActionButtons';
import { PotDisplay } from './PotDisplay';
import { CommunityCards } from './CommunityCards';
import { useAccount } from 'wagmi';
import { useGameState } from '../hooks/useGameState';

interface PokerTableProps {
  tableId: number;
}

export function PokerTable({ tableId }: PokerTableProps) {
  const { address } = useAccount();
  const { gameState, playerAction, isPlayerTurn } = useGameState(tableId);
  
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState(0);

  const handleAction = (action: string, amount?: number) => {
    if (!address) return;
    
    setSelectedAction(action);
    playerAction(action, amount || 0);
    
    // Reset after action
    setTimeout(() => {
      setSelectedAction(null);
      setBetAmount(0);
    }, 1000);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Poker Table */}
      <div className="relative">
        {/* Table Surface */}
        <div className="poker-table-gradient rounded-full w-[800px] h-[400px] border-8 border-amber-600 shadow-2xl relative">
          
          {/* Community Cards Area */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <CommunityCards cards={gameState.communityCards} />
            <PotDisplay amount={gameState.potSize} />
          </div>

          {/* Player Seats - 9 positions around the table */}
          {gameState.seats.map((seat, index) => (
            <PlayerSeat
              key={index}
              position={index}
              player={seat.player}
              chips={seat.chips}
              cards={seat.cards}
              isDealer={seat.isDealer}
              isCurrentTurn={seat.isCurrentTurn}
              isHero={seat.player?.address === address}
              lastAction={seat.lastAction}
              totalSeats={9}
            />
          ))}

          {/* Dealer Button */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-16">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold text-sm">
              D
            </div>
          </div>
        </div>

        {/* Action Buttons - Only show when it's player's turn */}
        {isPlayerTurn && (
          <div className="absolute bottom-[-100px] left-1/2 transform -translate-x-1/2">
            <ActionButtons
              onAction={handleAction}
              currentBet={gameState.currentBet}
              playerChips={gameState.playerChips}
              minRaise={gameState.minRaise}
              selectedAction={selectedAction}
            />
          </div>
        )}
      </div>

      {/* Game Info Panel */}
      <div className="absolute top-4 left-4 bg-surface rounded-lg p-4 min-w-[200px]">
        <h3 className="font-semibold mb-2">Table {tableId}</h3>
        <div className="space-y-1 text-sm text-gray-300">
          <div>Blinds: {gameState.smallBlind}/{gameState.bigBlind} b402</div>
          <div>Players: {gameState.activePlayers}/9</div>
          <div>Hand: #{gameState.handNumber}</div>
          <div className="capitalize">Stage: {gameState.stage}</div>
        </div>
      </div>

      {/* Player Stats */}
      {address && (
        <div className="absolute top-4 right-4 bg-surface rounded-lg p-4 min-w-[200px]">
          <h3 className="font-semibold mb-2">Your Stats</h3>
          <div className="space-y-1 text-sm text-gray-300">
            <div>Chips: {gameState.playerChips} b402</div>
            <div>Position: {gameState.playerPosition}</div>
            <div>Hands Won: {gameState.handsWon}</div>
            <div>Win Rate: {gameState.winRate}%</div>
          </div>
        </div>
      )}
    </div>
  );
}