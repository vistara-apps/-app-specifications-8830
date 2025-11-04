import React, { useState } from 'react';
import { Header } from './components/Header';
import { PokerTable } from './components/PokerTable';
import { Sidebar } from './components/Sidebar';
import { useAccount } from 'wagmi';

function App() {
  const { isConnected } = useAccount();
  const [selectedTable, setSelectedTable] = useState(1);

  return (
    <div className="min-h-screen bg-bg text-text-light">
      <Header />
      
      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Game Area */}
        <div className="flex-1 p-6">
          {isConnected ? (
            <PokerTable tableId={selectedTable} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-4">Welcome to DePoker Pro</h2>
                <p className="text-lg text-gray-400 mb-8">
                  Connect your wallet to start playing provably fair poker on BSC
                </p>
                <div className="bg-surface rounded-lg p-8 max-w-md mx-auto">
                  <h3 className="text-xl font-semibold mb-4">Features:</h3>
                  <ul className="text-left space-y-2 text-gray-300">
                    <li>• Provably fair card shuffling</li>
                    <li>• Instant b402 token settlements</li>
                    <li>• 9-player No-Limit Hold'em</li>
                    <li>• Low BSC transaction fees</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <Sidebar 
          selectedTable={selectedTable}
          onTableSelect={setSelectedTable}
        />
      </div>
    </div>
  );
}

export default App;