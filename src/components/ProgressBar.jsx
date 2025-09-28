import React from 'react';

const ProgressBar = ({ variant, percentage, label }) => {
  const getBarColor = () => {
    switch (variant) {
      case 'chancePercentage':
        if (percentage >= 50) return 'bg-green-500';
        if (percentage >= 25) return 'bg-yellow-500';
        return 'bg-red-500';
      default:
        return 'bg-accent';
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between items-center">
          <span className="text-text-secondary text-sm">{label}</span>
          <span className="text-text-primary font-medium">{percentage.toFixed(2)}%</span>
        </div>
      )}
      <div className="w-full bg-surface rounded-full h-2 overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ease-out ${getBarColor()}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;