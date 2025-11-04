import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Coins, Trophy, Users } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-surface border-b border-gray-800 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Coins className="w-6 h-6 text-text-dark" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-light">DePoker Pro</h1>
            <p className="text-xs text-gray-400">Provably Fair Poker</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-300 hover:text-primary transition-colors">
            Tables
          </a>
          <a href="#" className="text-gray-300 hover:text-primary transition-colors">
            Tournaments
          </a>
          <a href="#" className="text-gray-300 hover:text-primary transition-colors">
            Leaderboard
          </a>
        </nav>

        {/* Stats & Connect */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4 text-primary" />
              <span>1,247 online</span>
            </div>
            <div className="flex items-center space-x-1">
              <Trophy className="w-4 h-4 text-primary" />
              <span>$12.4K pot</span>
            </div>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}