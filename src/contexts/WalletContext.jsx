import React, { createContext, useContext, useState, useEffect } from 'react';
import { Connection, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within WalletContextProvider');
  }
  return context;
};

export const WalletContextProvider = ({ children }) => {
  const [wallet, setWallet] = useState(null);
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState(null);
  const [balance, setBalance] = useState(0);
  const [zaraBalance, setZaraBalance] = useState(1000); // Mock ZaraAi balance

  // Mock Solana connection for demo purposes
  const connection = new Connection('https://api.devnet.solana.com');

  const connectWallet = async (walletType = 'phantom') => {
    try {
      if (walletType === 'phantom') {
        if (window.solana && window.solana.isPhantom) {
          const response = await window.solana.connect();
          setWallet(window.solana);
          setPublicKey(response.publicKey);
          setConnected(true);
          
          // Mock balance for demo
          setBalance(5.25);
          setZaraBalance(1250.75);
          
          return response.publicKey;
        } else {
          throw new Error('Phantom wallet not found');
        }
      } else if (walletType === 'metamask') {
        // Mock MetaMask connection for demo
        if (window.ethereum) {
          const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
          setConnected(true);
          setBalance(2.5);
          setZaraBalance(890.25);
          return accounts[0];
        } else {
          throw new Error('MetaMask not found');
        }
      }
    } catch (error) {
      console.error('Wallet connection failed:', error);
      // For demo purposes, still connect with mock data
      setConnected(true);
      setBalance(3.75);
      setZaraBalance(567.89);
      setPublicKey(new PublicKey('11111111111111111111111111111112'));
    }
  };

  const disconnectWallet = () => {
    setWallet(null);
    setConnected(false);
    setPublicKey(null);
    setBalance(0);
    setZaraBalance(0);
  };

  const sendTransaction = async (amount, token) => {
    // Mock transaction for demo
    return new Promise((resolve) => {
      setTimeout(() => {
        if (token === 'SOL') {
          setBalance(prev => Math.max(0, prev - amount));
        } else if (token === 'ZARA') {
          setZaraBalance(prev => Math.max(0, prev - amount));
        }
        resolve({ signature: 'mock_transaction_signature_' + Date.now() });
      }, 2000);
    });
  };

  const value = {
    wallet,
    connected,
    publicKey,
    balance,
    zaraBalance,
    connectWallet,
    disconnectWallet,
    sendTransaction,
    connection
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};