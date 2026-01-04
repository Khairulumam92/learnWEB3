'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { Button } from '@/components/UI/Button';
import { Wallet, Loader2 } from 'lucide-react';

export function WalletConnect() {
  const { wallet, connectWallet, disconnectWallet } = useWeb3();

  if (wallet.isConnected) {
    return (
      <Button
        variant="danger"
        onClick={disconnectWallet}
        className="animate-slide-up"
      >
        <Wallet className="mr-2 h-4 w-4" />
        Disconnect Wallet
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      onClick={connectWallet}
      isLoading={wallet.isConnecting}
      className="animate-slide-up"
    >
      {wallet.isConnecting ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <Wallet className="mr-2 h-4 w-4" />
          Connect Wallet
        </>
      )}
    </Button>
  );
}

