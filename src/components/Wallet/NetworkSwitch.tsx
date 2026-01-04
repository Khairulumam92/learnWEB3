'use client';

import React, { useState } from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { Button } from '@/components/UI/Button';
import { Card } from '@/components/UI/Card';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { REQUIRED_CHAIN_ID } from '@/utils/constants';
import toast from 'react-hot-toast';

export function NetworkSwitch() {
  const { wallet, switchNetwork } = useWeb3();
  const [isSwitching, setIsSwitching] = useState(false);

  if (!wallet.isConnected) {
    return null;
  }

  if (wallet.chainId === REQUIRED_CHAIN_ID) {
    return (
      <Card className="bg-green-500/10 backdrop-blur-xl border-green-500/20">
        <div className="flex items-center gap-3">
          <CheckCircle className="h-5 w-5 text-green-400" />
          <div>
            <p className="font-medium text-green-300">
              Network Connected
            </p>
            <p className="text-sm text-green-400/80">
              Successfully connected to Mumbai Testnet
            </p>
          </div>
        </div>
      </Card>
    );
  }

  const handleSwitch = async () => {
    setIsSwitching(true);
    try {
      const success = await switchNetwork();
      if (success) {
        toast.success('Network switched successfully!');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error('Failed to switch network');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to switch network');
    } finally {
      setIsSwitching(false);
    }
  };

  return (
      <Card className="bg-yellow-500/10 backdrop-blur-xl border-yellow-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-yellow-400" />
            <div>
              <p className="font-medium text-yellow-300">
                Wrong Network
              </p>
              <p className="text-sm text-yellow-400/80">
                Please switch to Mumbai Testnet (Chain ID: {REQUIRED_CHAIN_ID})
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            onClick={handleSwitch}
            isLoading={isSwitching}
          >
            Switch Network
          </Button>
        </div>
      </Card>
  );
}

