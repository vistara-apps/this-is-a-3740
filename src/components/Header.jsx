import React from 'react';
import WalletConnectButton from './WalletConnectButton';

const Header = () => {
  return (
    <header className="w-full py-4 px-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-bold gradient-text">ZaraAi</div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Historical Wins
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Provably Fair
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Stats
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Discord
            </a>
          </nav>
        </div>
        
        <WalletConnectButton />
      </div>
    </header>
  );
};

export default Header;