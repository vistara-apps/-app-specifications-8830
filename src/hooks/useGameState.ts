import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

interface Player {
  address: string;
  nickname: string;
  avatar?: string;
}

interface Seat {
  player: Player | null;
  chips: number;
  cards: string[];
  isDealer: boolean;
  isCurrentTurn: boolean;
  lastAction?: string;
}

interface GameState {
  tableId: number;
  stage: 'waiting' | 'preflop' | 'flop' | 'turn' | 'river' | 'showdown';
  potSize: number;
  communityCards: string[];
  seats: Seat[];
  currentBet: number;
  minRaise: number;
  smallBlind: number;
  bigBlind: number;
  activePlayers: number;
  handNumber: number;
  playerChips: number;
  playerPosition: string;
  handsWon: number;
  winRate: number;
}

export function useGameState(tableId: number) {
  const { address } = useAccount();
  
  // Mock game state - in real app, this would come from smart contract
  const [gameState, setGameState] = useState<GameState>({
    tableId,
    stage: 'preflop',
    potSize: 150,
    communityCards: ['AS', 'KH', 'QD'],
    seats: [
      {
        player: { address: '0x123...', nickname: 'Player1' },
        chips: 1500,
        cards: ['AH', 'AD'],
        isDealer: false,
        isCurrentTurn: false,
        lastAction: 'call'
      },
      {
        player: { address: '0x456...', nickname: 'CryptoKing' },
        chips: 2300,
        cards: ['back', 'back'],
        isDealer: true,
        isCurrentTurn: false,
        lastAction: 'raise'
      },
      {
        player: address ? { address, nickname: 'You' } : null,
        chips: 1800,
        cards: address ? ['KS', 'KD'] : [],
        isDealer: false,
        isCurrentTurn: true,
        lastAction: undefined
      },
      { player: null, chips: 0, cards: [], isDealer: false, isCurrentTurn: false },
      { player: null, chips: 0, cards: [], isDealer: false, isCurrentTurn: false },
      { player: null, chips: 0, cards: [], isDealer: false, isCurrentTurn: false },
      { player: null, chips: 0, cards: [], isDealer: false, isCurrentTurn: false },
      { player: null, chips: 0, cards: [], isDealer: false, isCurrentTurn: false },
      { player: null, chips: 0, cards: [], isDealer: false, isCurrentTurn: false },
    ],
    currentBet: 50,
    minRaise: 100,
    smallBlind: 25,
    bigBlind: 50,
    activePlayers: 3,
    handNumber: 42,
    playerChips: 1800,
    playerPosition: 'Button',
    handsWon: 28,
    winRate: 64.2
  });

  const isPlayerTurn = gameState.seats.some(seat => 
    seat.player?.address === address && seat.isCurrentTurn
  );

  const playerAction = (action: string, amount: number) => {
    console.log(`Player action: ${action}`, amount);
    
    // Mock action processing - in real app, this would call smart contract
    setGameState(prev => ({
      ...prev,
      seats: prev.seats.map(seat => 
        seat.player?.address === address 
          ? { ...seat, isCurrentTurn: false, lastAction: action }
          : seat
      )
    }));

    // Simulate next player's turn
    setTimeout(() => {
      setGameState(prev => {
        const currentPlayerIndex = prev.seats.findIndex(seat => seat.player?.address === address);
        const nextPlayerIndex = (currentPlayerIndex + 1) % prev.seats.length;
        
        return {
          ...prev,
          seats: prev.seats.map((seat, index) => ({
            ...seat,
            isCurrentTurn: index === nextPlayerIndex && seat.player !== null
          }))
        };
      });
    }, 2000);
  };

  return {
    gameState,
    playerAction,
    isPlayerTurn
  };
}