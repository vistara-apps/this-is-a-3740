import React from 'react';
import { Clock, TrendingUp, Users, Zap } from 'lucide-react';

const DisplayCard = ({ variant, data }) => {
  const renderContent = () => {
    switch (variant) {
      case 'countdown':
        return (
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-accent" />
              <span className="text-text-secondary font-medium">Next Draw</span>
            </div>
            <div className="text-3xl font-bold text-text-primary font-mono">
              {data.timeRemaining}
            </div>
          </div>
        );
        
      case 'jackpot':
        return (
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <span className="text-text-secondary font-medium">Current Jackpot</span>
            </div>
            <div className="text-4xl font-bold gradient-text">
              ${data.amount.toLocaleString()}
            </div>
          </div>
        );
        
      case 'participants':
        return (
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Users className="w-5 h-5 text-accent" />
              <span className="text-text-secondary font-medium">Total Bets</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {data.count}
            </div>
          </div>
        );
        
      case 'userStats':
        return (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-text-secondary font-medium">Your Stats</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-text-secondary text-sm">Total Bet</div>
                <div className="text-text-primary font-semibold">
                  {data.totalBet.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-text-secondary text-sm">Win Chance</div>
                <div className="text-accent font-semibold">
                  {data.winChance.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="glass-card p-6 rounded-xl shadow-card">
      {renderContent()}
    </div>
  );
};

export default DisplayCard;