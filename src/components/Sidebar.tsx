import React, { useState } from 'react';
import { Users, TrendingUp, Clock, Settings, Plus } from 'lucide-react';
import { TokenManager } from './TokenManager';

interface SidebarProps {
  selectedTable: number;
  onTableSelect: (tableId: number) => void;
}

export function Sidebar({ selectedTable, onTableSelect }: SidebarProps) {
  const [activeTab, setActiveTab] = useState('tables');

  const tables = [
    { id: 1, name: 'Micro Stakes', blinds: '1/2', players: 6, maxPlayers: 9, pot: 45 },
    { id: 2, name: 'Low Stakes', blinds: '5/10', players: 8, maxPlayers: 9, pot: 180 },
    { id: 3, name: 'Mid Stakes', blinds: '25/50', players: 4, maxPlayers: 9, pot: 320 },
    { id: 4, name: 'High Roller', blinds: '100/200', players: 3, maxPlayers: 9, pot: 1250 },
  ];

  const recentHands = [
    { id: 1, winner: 'Player123', amount: 45, time: '2m ago' },
    { id: 2, winner: 'CryptoKing', amount: 180, time: '5m ago' },
    { id: 3, winner: 'PokerPro', amount: 95, time: '8m ago' },
  ];

  return (
    <div className="w-80 bg-surface border-l border-gray-800 flex flex-col">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab('tables')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'tables' 
              ? 'text-primary border-b-2 border-primary' 
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Tables
        </button>
        <button
          onClick={() => setActiveTab('wallet')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'wallet' 
              ? 'text-primary border-b-2 border-primary' 
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Wallet
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'stats' 
              ? 'text-primary border-b-2 border-primary' 
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Stats
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'tables' && (
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Available Tables</h3>
              <button className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-text-dark hover:bg-accent transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              {tables.map((table) => (
                <div
                  key={table.id}
                  onClick={() => onTableSelect(table.id)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedTable === table.id
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-700 bg-bg hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{table.name}</h4>
                    <div className="flex items-center space-x-1 text-xs">
                      <Users className="w-3 h-3" />
                      <span>{table.players}/{table.maxPlayers}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>Blinds: {table.blinds} b402</span>
                    <span className="text-primary">Pot: {table.pot}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="font-medium mb-3">Recent Hands</h4>
              <div className="space-y-2">
                {recentHands.map((hand) => (
                  <div key={hand.id} className="flex items-center justify-between p-2 bg-bg rounded text-sm">
                    <div>
                      <div className="font-medium">{hand.winner}</div>
                      <div className="text-xs text-gray-400 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {hand.time}
                      </div>
                    </div>
                    <div className="text-primary font-semibold">
                      +{hand.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'wallet' && (
          <div className="p-4">
            <TokenManager />
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="p-4">
            <h3 className="font-semibold mb-4">Your Statistics</h3>
            
            <div className="space-y-4">
              <div className="bg-bg rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Total Hands</span>
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <div className="text-xl font-bold">1,247</div>
              </div>

              <div className="bg-bg rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Win Rate</span>
                  <TrendingUp className="w-4 h-4 text-success" />
                </div>
                <div className="text-xl font-bold text-success">64.2%</div>
              </div>

              <div className="bg-bg rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Total Winnings</span>
                  <TrendingUp className="w-4 h-4 text-primary" />
                </div>
                <div className="text-xl font-bold text-primary">+2,450 b402</div>
              </div>

              <div className="bg-bg rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Biggest Win</span>
                  <TrendingUp className="w-4 h-4 text-accent" />
                </div>
                <div className="text-xl font-bold text-accent">850 b402</div>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-medium mb-3">Recent Performance</h4>
              <div className="h-32 bg-bg rounded-lg flex items-center justify-center text-gray-400">
                <TrendingUp className="w-8 h-8" />
                <span className="ml-2">Chart Coming Soon</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}