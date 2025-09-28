import React, { useState } from 'react';
import { useWallet } from '../contexts/WalletContext';
import { Wallet, ChevronDown } from 'lucide-react';

const WalletConnectButton = () => {
  const { connected, publicKey, connectWallet, disconnectWallet } = useWallet();
  const [showDropdown, setShowDropdown] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = async (walletType) => {
    setConnecting(true);
    try {
      await connectWallet(walletType);
    } finally {
      setConnecting(false);
      setShowDropdown(false);
    }
  };

  const formatAddress = (address) => {
    if (!address) return '';
    const addressStr = address.toString();
    return `${addressStr.slice(0, 4)}...${addressStr.slice(-4)}`;
  };

  if (connected) {
    return (
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          <Wallet className="w-4 h-4" />
          <span className="text-sm font-medium">
            {formatAddress(publicKey)}
          </span>
          <ChevronDown className="w-4 h-4" />
        </button>
        
        {showDropdown && (
          <div className="absolute top-full right-0 mt-2 w-48 glass-card rounded-lg shadow-lg z-50">
            <button
              onClick={disconnectWallet}
              className="w-full px-4 py-2 text-left text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              Disconnect Wallet
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        disabled={connecting}
        className="glow-button px-6 py-2 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      >
        <Wallet className="w-4 h-4" />
        {connecting ? 'Connecting...' : 'Connect'}
      </button>
      
      {showDropdown && !connecting && (
        <div className="absolute top-full right-0 mt-2 w-48 glass-card rounded-lg shadow-lg z-50">
          <button
            onClick={() => handleConnect('phantom')}
            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center gap-3"
          >
            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">P</span>
            </div>
            Phantom
          </button>
          <button
            onClick={() => handleConnect('metamask')}
            className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors flex items-center gap-3 border-t border-white/10"
          >
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">M</span>
            </div>
            MetaMask
          </button>
        </div>
      )}
    </div>
  );
};

export default WalletConnectButton;