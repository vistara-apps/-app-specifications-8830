import React from 'react';
import { Coins } from 'lucide-react';

interface PotDisplayProps {
  amount: number;
}

export function PotDisplay({ amount }: PotDisplayProps) {
  return (
    <div className="bg-surface rounded-lg px-4 py-2 shadow-card border border-primary/20 mt-4">
      <div className="flex items-center justify-center space-x-2">
        <Coins className="w-5 h-5 text-primary" />
        <div className="text-center">
          <div className="text-xs text-gray-400">Pot</div>
          <div className="text-lg font-bold text-primary">
            {amount.toLocaleString()} b402
          </div>
        </div>
      </div>
    </div>
  );
}