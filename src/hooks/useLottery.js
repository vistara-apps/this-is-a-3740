import { useState, useEffect } from 'react';

export const useLottery = () => {
  const [currentEpoch, setCurrentEpoch] = useState({
    epochId: 1,
    startTime: Date.now() - (6 * 60 * 60 * 1000), // Started 6 hours ago
    endTime: Date.now() + (6 * 60 * 60 * 1000), // Ends in 6 hours
    totalJackpotValue: 1234.56,
    bets: [],
    commissionEarned: 12.34
  });

  const [timeRemaining, setTimeRemaining] = useState(0);
  const [userBets, setUserBets] = useState([]);
  const [totalUserBetAmount, setTotalUserBetAmount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, currentEpoch.endTime - now);
      setTimeRemaining(remaining);

      // Auto-start new epoch when current one ends
      if (remaining === 0) {
        startNewEpoch();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentEpoch.endTime]);

  const startNewEpoch = () => {
    const now = Date.now();
    setCurrentEpoch(prev => ({
      epochId: prev.epochId + 1,
      startTime: now,
      endTime: now + (12 * 60 * 60 * 1000), // 12 hours from now
      totalJackpotValue: prev.totalJackpotValue * 0.01, // 1% carries over
      bets: [],
      commissionEarned: 0
    }));
    setUserBets([]);
    setTotalUserBetAmount(0);
  };

  const placeBet = (amount, token, walletAddress) => {
    const newBet = {
      betId: Date.now().toString(),
      walletAddress,
      tokenBetOn: token,
      betAmount: amount,
      timestamp: Date.now(),
      winningProbability: 0,
      isWinner: false
    };

    setUserBets(prev => [...prev, newBet]);
    setTotalUserBetAmount(prev => prev + amount);
    
    setCurrentEpoch(prev => {
      const newBets = [...prev.bets, newBet];
      const newTotal = prev.totalJackpotValue + amount;
      
      // Recalculate probabilities for all bets
      const updatedBets = newBets.map(bet => ({
        ...bet,
        winningProbability: (bet.betAmount / newTotal) * 100
      }));

      return {
        ...prev,
        bets: updatedBets,
        totalJackpotValue: newTotal
      };
    });

    return newBet;
  };

  const getUserWinProbability = () => {
    if (currentEpoch.totalJackpotValue === 0) return 0;
    return (totalUserBetAmount / currentEpoch.totalJackpotValue) * 100;
  };

  const formatTimeRemaining = () => {
    const hours = Math.floor(timeRemaining / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return {
    currentEpoch,
    timeRemaining,
    formatTimeRemaining,
    userBets,
    totalUserBetAmount,
    placeBet,
    getUserWinProbability
  };
};