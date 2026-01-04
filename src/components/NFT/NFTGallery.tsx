'use client';

import React from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { useNFT } from '@/hooks/useNFT';
import { Card } from '@/components/UI/Card';
import { NFTCard } from './NFTCard';
import { Loader2, ImageOff } from 'lucide-react';

export function NFTGallery() {
  const { wallet } = useWeb3();
  const { nfts, loading, error } = useNFT(wallet.address);

  if (!wallet.isConnected) {
    return (
      <Card>
        <p className="text-gray-300 text-center">
          Connect your wallet to view your NFT collection
        </p>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card>
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary-400 mb-4" />
          <p className="text-gray-300">
            Loading NFTs...
          </p>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="bg-red-500/10 backdrop-blur-xl border-red-500/20">
        <div className="flex items-center gap-3">
          <ImageOff className="h-5 w-5 text-red-400" />
          <div>
            <p className="font-medium text-red-300">
              Error Loading NFTs
            </p>
            <p className="text-sm text-red-400/80">{error}</p>
          </div>
        </div>
      </Card>
    );
  }

  if (nfts.length === 0) {
    return (
      <Card>
        <div className="flex flex-col items-center justify-center py-12">
          <ImageOff className="h-12 w-12 text-gray-500 mb-4" />
          <p className="text-gray-400 text-center">
            No NFTs found in this wallet
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
        <Card variant="gradient" className="animate-fade-in">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            NFT Gallery
          </h2>
          <span className="px-3 py-1 bg-primary-500/20 backdrop-blur-sm text-primary-300 rounded-full text-sm font-medium border border-primary-500/30">
            {nfts.length} NFT{nfts.length > 1 ? 's' : ''}
          </span>
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {nfts.map((nft, index) => (
          <NFTCard key={`${nft.contractAddress}-${nft.tokenId}-${index}`} nft={nft} />
        ))}
      </div>
    </div>
  );
}

