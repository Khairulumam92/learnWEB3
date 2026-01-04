'use client';

import React, { useEffect } from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { Card } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { Copy, Check, RefreshCw } from 'lucide-react';
import { truncateAddress, formatBalance, copyToClipboard } from '@/utils/formatting';
import { useState } from 'react';
import toast from 'react-hot-toast';

export function WalletInfo() {
  const { wallet, refreshBalance } = useWeb3();
  const [copied, setCopied] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  if (!wallet.isConnected || !wallet.address) {
    return null;
  }

  const handleCopy = async () => {
    if (!wallet.address) return;
    try {
      await copyToClipboard(wallet.address);
      setCopied(true);
      toast.success('Address copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy address');
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshBalance();
    setIsRefreshing(false);
    toast.success('Balance updated!');
  };

  return (
    <Card variant="gradient" className="animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Wallet Info
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRefresh}
          isLoading={isRefreshing}
        >
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-400">
            Address
          </label>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-lg font-mono text-white">
              {truncateAddress(wallet.address)}
            </p>
            <button
              onClick={handleCopy}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              title="Copy address"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-400" />
              ) : (
                <Copy className="h-4 w-4 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Balance
          </label>
            <p className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent mt-1">
              {formatBalance(wallet.balance)} MATIC
            </p>
          </div>

        <div>
          <label className="text-sm font-medium text-gray-400">
            Network
          </label>
          <p className="text-lg text-white mt-1">
            {wallet.chainId === 80001
              ? 'Mumbai Testnet ✓'
              : `Chain ID: ${wallet.chainId}`}
          </p>
        </div>
      </div>
    </Card>
  );
}

