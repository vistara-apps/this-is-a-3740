import React, { useState } from 'react';
import { useWallet } from '../contexts/WalletContext';
import { ChevronDown } from 'lucide-react';

const TokenInput = ({ onBetChange, onTokenChange, disabled }) => {
  const { balance, zaraBalance } = useWallet();
  const [selectedToken, setSelectedToken] = useState('ZARA');
  const [amount, setAmount] = useState('');
  const [showTokenDropdown, setShowTokenDropdown] = useState(false);

  const tokens = [
    { symbol: 'ZARA', name: 'ZaraAi', balance: zaraBalance, decimals: 2 },
    { symbol: 'SOL', name: 'Solana', balance: balance, decimals: 4 }
  ];

  const currentToken = tokens.find(t => t.symbol === selectedToken);

  const handleAmountChange = (value) => {
    setAmount(value);
    onBetChange(parseFloat(value) || 0);
  };

  const handleTokenSelect = (token) => {
    setSelectedToken(token.symbol);
    setShowTokenDropdown(false);
    onTokenChange(token.symbol);
  };

  const setMaxAmount = () => {
    const maxAmount = currentToken.balance.toFixed(currentToken.decimals);
    setAmount(maxAmount);
    handleAmountChange(maxAmount);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-text-primary font-medium">Bet Amount</label>
        <span className="text-text-secondary text-sm">
          Balance: {currentToken.balance.toFixed(currentToken.decimals)} {selectedToken}
        </span>
      </div>
      
      <div className="relative">
        <div className="flex">
          <input
            type="number"
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            placeholder="0.00"
            disabled={disabled}
            className="flex-1 px-4 py-3 bg-surface text-text-primary rounded-l-lg border border-white/20 focus:border-accent focus:outline-none disabled:opacity-50"
            step="0.01"
            min="0"
            max={currentToken.balance}
          />
          
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowTokenDropdown(!showTokenDropdown)}
              disabled={disabled}
              className="px-4 py-3 bg-surface text-text-primary rounded-r-lg border border-l-0 border-white/20 hover:bg-white/5 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              <span className="font-medium">{selectedToken}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            
            {showTokenDropdown && (
              <div className="absolute top-full right-0 mt-1 w-48 glass-card rounded-lg shadow-lg z-50">
                {tokens.map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => handleTokenSelect(token)}
                    className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center justify-between first:rounded-t-lg last:rounded-b-lg"
                  >
                    <div>
                      <div className="font-medium">{token.symbol}</div>
                      <div className="text-xs text-text-secondary">{token.name}</div>
                    </div>
                    <div className="text-sm text-text-secondary">
                      {token.balance.toFixed(token.decimals)}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <button
          type="button"
          onClick={setMaxAmount}
          disabled={disabled}
          className="absolute right-16 top-1/2 transform -translate-y-1/2 text-accent text-sm font-medium hover:text-accent/80 transition-colors disabled:opacity-50"
        >
          MAX
        </button>
      </div>
    </div>
  );
};

export default TokenInput;