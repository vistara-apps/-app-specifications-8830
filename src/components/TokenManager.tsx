import React, { useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, Coins, ExternalLink } from 'lucide-react';
import { useAccount, useBalance } from 'wagmi';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function TokenManager() {
  const { address } = useAccount();
  const { data: balance } = useBalance({ address });
  const { createSession } = usePaymentContext();
  
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isDepositing, setIsDepositing] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  // Mock b402 balance - in real app, this would come from contract
  const b402Balance = 1250;

  const handleDeposit = async () => {
    if (!depositAmount || isDepositing) return;
    
    setIsDepositing(true);
    try {
      await createSession();
      // In real implementation, this would call the deposit function
      console.log(`Depositing ${depositAmount} b402`);
      setDepositAmount('');
    } catch (error) {
      console.error('Deposit failed:', error);
    } finally {
      setIsDepositing(false);
    }
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount || isWithdrawing) return;
    
    setIsWithdrawing(true);
    try {
      // In real implementation, this would call the withdraw function
      console.log(`Withdrawing ${withdrawAmount} b402`);
      setWithdrawAmount('');
    } catch (error) {
      console.error('Withdraw failed:', error);
    } finally {
      setIsWithdrawing(false);
    }
  };

  if (!address) {
    return (
      <div className="text-center py-8">
        <Coins className="w-12 h-12 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400">Connect your wallet to manage tokens</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Balance Display */}
      <div className="bg-bg rounded-lg p-4">
        <h3 className="font-semibold mb-4">Token Balances</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Coins className="w-4 h-4 text-text-dark" />
              </div>
              <span>b402 (Game Token)</span>
            </div>
            <span className="font-semibold text-primary">
              {b402Balance.toLocaleString()}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-black">BNB</span>
              </div>
              <span>BNB</span>
            </div>
            <span className="font-semibold">
              {balance ? parseFloat(balance.formatted).toFixed(4) : '0.0000'}
            </span>
          </div>
        </div>
      </div>

      {/* Deposit Section */}
      <div className="bg-bg rounded-lg p-4">
        <h4 className="font-medium mb-3 flex items-center">
          <ArrowDownToLine className="w-4 h-4 mr-2 text-success" />
          Deposit b402
        </h4>
        
        <div className="space-y-3">
          <input
            type="number"
            placeholder="Amount to deposit"
            value={depositAmount}
            onChange={(e) => setDepositAmount(e.target.value)}
            className="w-full px-3 py-2 bg-surface border border-gray-700 rounded-lg focus:border-primary focus:outline-none"
          />
          
          <button
            onClick={handleDeposit}
            disabled={!depositAmount || isDepositing}
            className="w-full py-2 bg-success text-white rounded-lg font-medium hover:bg-success/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isDepositing ? 'Depositing...' : 'Deposit to Table'}
          </button>
          
          <p className="text-xs text-gray-400">
            Deposit b402 tokens to your table balance for playing poker
          </p>
        </div>
      </div>

      {/* Withdraw Section */}
      <div className="bg-bg rounded-lg p-4">
        <h4 className="font-medium mb-3 flex items-center">
          <ArrowUpFromLine className="w-4 h-4 mr-2 text-primary" />
          Withdraw b402
        </h4>
        
        <div className="space-y-3">
          <input
            type="number"
            placeholder="Amount to withdraw"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            max={b402Balance}
            className="w-full px-3 py-2 bg-surface border border-gray-700 rounded-lg focus:border-primary focus:outline-none"
          />
          
          <button
            onClick={handleWithdraw}
            disabled={!withdrawAmount || isWithdrawing || Number(withdrawAmount) > b402Balance}
            className="w-full py-2 bg-primary text-text-dark rounded-lg font-medium hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isWithdrawing ? 'Withdrawing...' : 'Withdraw to Wallet'}
          </button>
          
          <p className="text-xs text-gray-400">
            Withdraw b402 tokens from your table balance to your wallet
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-bg rounded-lg p-4">
        <h4 className="font-medium mb-3">Quick Actions</h4>
        
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setDepositAmount('100')}
            className="py-2 px-3 bg-surface border border-gray-700 rounded text-sm hover:border-primary transition-colors"
          >
            Deposit 100
          </button>
          <button
            onClick={() => setDepositAmount('500')}
            className="py-2 px-3 bg-surface border border-gray-700 rounded text-sm hover:border-primary transition-colors"
          >
            Deposit 500
          </button>
          <button
            onClick={() => setWithdrawAmount(String(Math.floor(b402Balance / 2)))}
            className="py-2 px-3 bg-surface border border-gray-700 rounded text-sm hover:border-primary transition-colors"
          >
            Withdraw Half
          </button>
          <button
            onClick={() => setWithdrawAmount(String(b402Balance))}
            className="py-2 px-3 bg-surface border border-gray-700 rounded text-sm hover:border-primary transition-colors"
          >
            Withdraw All
          </button>
        </div>
      </div>

      {/* Contract Info */}
      <div className="bg-bg rounded-lg p-4">
        <h4 className="font-medium mb-3">Contract Information</h4>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">b402 Contract:</span>
            <a 
              href="https://bscscan.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-accent flex items-center"
            >
              View <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Network:</span>
            <span>BSC Mainnet</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Decimals:</span>
            <span>18</span>
          </div>
        </div>
      </div>
    </div>
  );
}