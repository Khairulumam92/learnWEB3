'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ethers } from 'ethers';
import { WalletState, Transaction } from '@/types/web3';
import { REQUIRED_CHAIN_ID } from '@/utils/constants';
import { getProvider, formatEther, requestNetworkSwitch } from '@/utils/web3';

interface Web3ContextType {
  wallet: WalletState;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  refreshBalance: () => Promise<void>;
  switchNetwork: () => Promise<boolean>;
  sendTransaction: (to: string, amount: string) => Promise<string | null>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export function Web3Provider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    balance: '0',
    isConnected: false,
    chainId: null,
    isConnecting: false,
    error: null,
  });

  const checkConnection = async () => {
    if (typeof window === 'undefined' || !window.ethereum) return;

    try {
      const provider = await getProvider();
      if (!provider) return;

      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length > 0) {
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        const balance = await provider.getBalance(address);
        const network = await provider.getNetwork();

        setWallet({
          address,
          balance: formatEther(balance),
          isConnected: true,
          chainId: Number(network.chainId),
          isConnecting: false,
          error: null,
        });
      }
    } catch (error: any) {
      console.error('Error checking connection:', error);
      setWallet((prev) => ({ ...prev, error: error.message }));
    }
  };

  useEffect(() => {
    checkConnection();

    if (typeof window !== 'undefined' && window.ethereum) {
      window.ethereum.on('accountsChanged', () => {
        checkConnection();
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });

      return () => {
        window.ethereum?.removeListener('accountsChanged', checkConnection);
        window.ethereum?.removeListener('chainChanged', () => {});
      };
    }
  }, []);

  const connectWallet = async () => {
    if (typeof window === 'undefined' || !window.ethereum) {
      setWallet((prev) => ({
        ...prev,
        error: 'MetaMask tidak terdeteksi. Silakan install MetaMask extension.',
      }));
      return;
    }

    setWallet((prev) => ({ ...prev, isConnecting: true, error: null }));

    try {
      const provider = await getProvider();
      if (!provider) throw new Error('Provider tidak tersedia');

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (accounts.length === 0) {
        throw new Error('Tidak ada account yang terhubung');
      }

      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const balance = await provider.getBalance(address);
      const network = await provider.getNetwork();
      const chainId = Number(network.chainId);

      setWallet({
        address,
        balance: formatEther(balance),
        isConnected: true,
        chainId,
        isConnecting: false,
        error: null,
      });

      if (chainId !== REQUIRED_CHAIN_ID) {
        setWallet((prev) => ({
          ...prev,
          error: `Silakan switch ke Mumbai Testnet (Chain ID: ${REQUIRED_CHAIN_ID})`,
        }));
      }
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      setWallet((prev) => ({
        ...prev,
        isConnecting: false,
        error: error.message || 'Gagal menghubungkan wallet',
      }));
    }
  };

  const disconnectWallet = () => {
    setWallet({
      address: null,
      balance: '0',
      isConnected: false,
      chainId: null,
      isConnecting: false,
      error: null,
    });
  };

  const refreshBalance = async () => {
    if (!wallet.address) return;

    try {
      const provider = await getProvider();
      if (!provider) return;

      const balance = await provider.getBalance(wallet.address);
      setWallet((prev) => ({
        ...prev,
        balance: formatEther(balance),
      }));
    } catch (error: any) {
      console.error('Error refreshing balance:', error);
    }
  };

  const switchNetwork = async (): Promise<boolean> => {
    return await requestNetworkSwitch();
  };

  const sendTransaction = async (
    to: string,
    amount: string
  ): Promise<string | null> => {
    if (!wallet.address) {
      throw new Error('Wallet tidak terhubung');
    }

    try {
      const provider = await getProvider();
      if (!provider) throw new Error('Provider tidak tersedia');

      const signer = await provider.getSigner();
      const tx = await signer.sendTransaction({
        to,
        value: ethers.parseEther(amount),
      });

      return tx.hash;
    } catch (error: any) {
      console.error('Error sending transaction:', error);
      throw error;
    }
  };

  return (
    <Web3Context.Provider
      value={{
        wallet,
        connectWallet,
        disconnectWallet,
        refreshBalance,
        switchNetwork,
        sendTransaction,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
}

