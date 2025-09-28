import React from 'react';
import { X, Loader, CheckCircle, AlertCircle } from 'lucide-react';

const BetConfirmationModal = ({ isOpen, onClose, state, betDetails, onConfirm }) => {
  if (!isOpen) return null;

  const renderContent = () => {
    switch (state) {
      case 'confirm':
        return (
          <>
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Confirm Your Bet
              </h3>
              <p className="text-text-secondary">
                Review your bet details before confirming
              </p>
            </div>
            
            <div className="glass-card p-4 rounded-lg mb-6 space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Amount:</span>
                <span className="text-text-primary font-medium">
                  {betDetails.amount} {betDetails.token}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Win Probability:</span>
                <span className="text-accent font-medium">
                  {betDetails.probability}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Potential Winnings:</span>
                <span className="text-green-400 font-medium">
                  {betDetails.potentialWinnings} {betDetails.token}
                </span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-surface text-text-primary rounded-lg hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 glow-button px-4 py-2 text-white rounded-lg"
              >
                Confirm Bet
              </button>
            </div>
          </>
        );
        
      case 'pending':
        return (
          <div className="text-center py-8">
            <Loader className="w-12 h-12 text-accent mx-auto mb-4 animate-spin" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              Processing Transaction
            </h3>
            <p className="text-text-secondary">
              Please wait while your bet is being processed...
            </p>
          </div>
        );
        
      case 'success':
        return (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              Bet Placed Successfully!
            </h3>
            <p className="text-text-secondary mb-6">
              Your bet has been confirmed and added to the current jackpot.
            </p>
            <button
              onClick={onClose}
              className="glow-button px-6 py-2 text-white rounded-lg"
            >
              Continue
            </button>
          </div>
        );
        
      case 'error':
        return (
          <div className="text-center py-8">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              Transaction Failed
            </h3>
            <p className="text-text-secondary mb-6">
              There was an error processing your bet. Please try again.
            </p>
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-surface text-text-primary rounded-lg hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 glow-button px-4 py-2 text-white rounded-lg"
              >
                Try Again
              </button>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-card p-6 rounded-xl w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <div></div>
          {state !== 'pending' && (
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        
        {renderContent()}
      </div>
    </div>
  );
};

export default BetConfirmationModal;