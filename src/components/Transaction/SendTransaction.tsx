'use client';

import React, { useState } from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { Card } from '@/components/UI/Card';
import { Button } from '@/components/UI/Button';
import { Send, ExternalLink } from 'lucide-react';
import { isValidAddress } from '@/utils/web3';
import { BLOCK_EXPLORER_URL } from '@/utils/constants';
import toast from 'react-hot-toast';

export function SendTransaction() {
  const { wallet, sendTransaction, refreshBalance } = useWeb3();
  const [toAddress, setToAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  if (!wallet.isConnected) {
    return (
      <Card>
        <p className="text-gray-300 text-center">
          Connect your wallet to send transactions
        </p>
      </Card>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidAddress(toAddress)) {
      toast.error('Invalid address');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Amount must be greater than 0');
      return;
    }

    if (parseFloat(amount) > parseFloat(wallet.balance)) {
      toast.error('Insufficient balance');
      return;
    }

    setIsSending(true);
    setTxHash(null);

    try {
      const hash = await sendTransaction(toAddress, amount);
      setTxHash(hash);
      toast.success('Transaction sent successfully!');
      
      // Refresh balance after a delay
      setTimeout(() => {
        refreshBalance();
      }, 3000);

      // Reset form
      setToAddress('');
      setAmount('');
    } catch (error: any) {
      console.error('Transaction error:', error);
      toast.error(error.message || 'Failed to send transaction');
    } finally {
      setIsSending(false);
    }
  };

  const maxAmount = wallet.balance;

  return (
    <Card className="animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Send className="h-6 w-6 text-primary-400" />
        <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Send Transaction
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="toAddress"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            To Address
          </label>
          <input
            id="toAddress"
            type="text"
            value={toAddress}
            onChange={(e) => setToAddress(e.target.value)}
            placeholder="0x..."
            className="w-full px-4 py-2 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono"
            required
          />
        </div>

        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Amount (MATIC)
          </label>
          <div className="flex gap-2">
            <input
              id="amount"
              type="number"
              step="0.0001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.0"
              min="0"
              max={maxAmount}
              className="flex-1 px-4 py-2 border border-white/20 rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setAmount(maxAmount)}
            >
              Max
            </Button>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Balance: {parseFloat(maxAmount).toFixed(4)} MATIC
          </p>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          isLoading={isSending}
          disabled={!toAddress || !amount || isSending}
        >
          <Send className="mr-2 h-4 w-4" />
          Send Transaction
        </Button>
      </form>

      {txHash && (
        <div className="mt-4 p-4 bg-green-500/10 backdrop-blur-sm border border-green-500/20 rounded-lg">
          <p className="text-sm font-medium text-green-300 mb-2">
            Transaction Successful!
          </p>
          <a
            href={`${BLOCK_EXPLORER_URL}/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 hover:underline transition-colors"
          >
            View on Block Explorer
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      )}
    </Card>
  );
}

