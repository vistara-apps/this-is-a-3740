import React, { useState, useEffect } from 'react';
import { useWallet } from './contexts/WalletContext';
import { useLottery } from './hooks/useLottery';
import Header from './components/Header';
import DisplayCard from './components/DisplayCard';
import TokenInput from './components/TokenInput';
import BetConfirmationModal from './components/BetConfirmationModal';
import ProgressBar from './components/ProgressBar';

function App() {
  const { connected, publicKey, sendTransaction } = useWallet();
  const { 
    currentEpoch, 
    formatTimeRemaining, 
    totalUserBetAmount,
    placeBet,
    getUserWinProbability 
  } = useLottery();

  const [betAmount, setBetAmount] = useState(0);
  const [selectedToken, setSelectedToken] = useState('ZARA');
  const [modalState, setModalState] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handlePlaceBet = () => {
    if (!connected) {
      alert('Please connect your wallet first');
      return;
    }

    if (betAmount <= 0) {
      alert('Please enter a valid bet amount');
      return;
    }

    const potentialWinnings = currentEpoch.totalJackpotValue * 0.99; // 99% of jackpot
    const probability = (betAmount / (currentEpoch.totalJackpotValue + betAmount)) * 100;

    setModalState('confirm');
    setShowModal(true);
  };

  const confirmBet = async () => {
    setModalState('pending');
    
    try {
      await sendTransaction(betAmount, selectedToken);
      
      placeBet(betAmount, selectedToken, publicKey?.toString() || 'demo_address');
      
      setModalState('success');
      setBetAmount(0);
    } catch (error) {
      console.error('Bet failed:', error);
      setModalState('error');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setModalState(null);
  };

  const potentialWinnings = currentEpoch.totalJackpotValue * 0.99;
  const userWinProbability = getUserWinProbability();
  const betProbability = betAmount > 0 ? (betAmount / (currentEpoch.totalJackpotValue + betAmount)) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Main Jackpot Display */}
        <div className="text-center mb-12">
          <div className="glass-card p-8 rounded-2xl mb-8 max-w-2xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
              Solana Jackpot Lottery
            </h1>
            <p className="text-text-secondary mb-8">
              Your Chance to Win Big on Solana, Every 12 Hours
            </p>
            
            {/* Jackpot Globe */}
            <div className="relative mx-auto mb-8 w-48 h-48">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-float shadow-2xl">
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">ZaraAi</div>
                    <div className="text-sm text-white/80">Draw Winner</div>
                  </div>
                </div>
              </div>
              <div className="absolute inset-4 bg-white/20 rounded-full backdrop-blur-sm"></div>
            </div>
            
            {/* Jackpot Amount */}
            <div className="text-center mb-6">
              <div className="text-sm text-text-secondary mb-2">Current Jackpot</div>
              <div className="text-5xl font-bold gradient-text">
                ${currentEpoch.totalJackpotValue.toLocaleString(undefined, { 
                  minimumFractionDigits: 2, 
                  maximumFractionDigits: 2 
                })}
              </div>
            </div>

            {/* Countdown */}
            <div className="text-center">
              <div className="text-sm text-text-secondary mb-2">Next Draw In</div>
              <div className="text-2xl font-mono font-bold text-text-primary">
                {formatTimeRemaining()}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <DisplayCard 
            variant="participants" 
            data={{ count: currentEpoch.bets.length }} 
          />
          <DisplayCard 
            variant="countdown" 
            data={{ timeRemaining: formatTimeRemaining() }} 
          />
          {connected && (
            <DisplayCard 
              variant="userStats" 
              data={{ 
                totalBet: totalUserBetAmount,
                winChance: userWinProbability 
              }} 
            />
          )}
        </div>

        {/* Betting Interface */}
        <div className="glass-card p-6 rounded-xl mb-8">
          <h2 className="text-xl font-semibold text-text-primary mb-6">Place Your Bet</h2>
          
          {connected ? (
            <div className="space-y-6">
              <TokenInput
                onBetChange={setBetAmount}
                onTokenChange={setSelectedToken}
                disabled={false}
              />
              
              {betAmount > 0 && (
                <div className="space-y-4">
                  <ProgressBar
                    variant="chancePercentage"
                    percentage={betProbability}
                    label="Your Win Probability"
                  />
                  
                  <div className="glass-card p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-text-secondary">Potential Winnings:</span>
                        <div className="text-green-400 font-semibold">
                          {potentialWinnings.toFixed(2)} {selectedToken}
                        </div>
                      </div>
                      <div>
                        <span className="text-text-secondary">Win Probability:</span>
                        <div className="text-accent font-semibold">
                          {betProbability.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <button
                onClick={handlePlaceBet}
                disabled={betAmount <= 0}
                className="w-full glow-button py-3 text-white font-semibold rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {betAmount > 0 ? `Bet ${betAmount} ${selectedToken}` : 'Enter Bet Amount'}
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-text-secondary mb-4">
                Connect your wallet to start betting
              </p>
              <div className="text-sm text-text-secondary">
                Supported wallets: Phantom, MetaMask
              </div>
            </div>
          )}
        </div>

        {/* How It Works */}
        <div className="glass-card p-6 rounded-xl">
          <h2 className="text-xl font-semibold text-text-primary mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-accent font-bold">1</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Connect & Bet</h3>
              <p className="text-text-secondary">
                Connect your wallet and place bets with SOL or ZaraAi tokens
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-accent font-bold">2</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Provably Fair</h3>
              <p className="text-text-secondary">
                Your win probability is proportional to your bet size vs total jackpot
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-accent font-bold">3</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-2">Win Big</h3>
              <p className="text-text-secondary">
                Winner gets 99% of the jackpot, automatically paid to their wallet
              </p>
            </div>
          </div>
        </div>
      </main>

      <BetConfirmationModal
        isOpen={showModal}
        onClose={closeModal}
        state={modalState}
        betDetails={{
          amount: betAmount,
          token: selectedToken,
          probability: betProbability.toFixed(2),
          potentialWinnings: potentialWinnings.toFixed(2)
        }}
        onConfirm={confirmBet}
      />
    </div>
  );
}

export default App;