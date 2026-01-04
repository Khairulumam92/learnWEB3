import React from 'react';
import { NFT } from '@/types/web3';
import { ExternalLink } from 'lucide-react';
import { BLOCK_EXPLORER_URL } from '@/utils/constants';

interface NFTCardProps {
  nft: NFT;
}

export function NFTCard({ nft }: NFTCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl hover:shadow-primary-500/20 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]">
      <div className="aspect-square overflow-hidden bg-gradient-to-br from-gray-900 to-black">
        <img
          src={nft.image || '/placeholder-nft.svg'}
          alt={nft.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder-nft.svg';
          }}
        />
      </div>
      <div className="p-4 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="font-bold text-lg text-white mb-1 truncate">
          {nft.name}
        </h3>
        <p className="text-sm text-gray-400 mb-2 truncate">
          {nft.collection}
        </p>
        {nft.description && (
          <p className="text-xs text-gray-500 mb-3 line-clamp-2">
            {nft.description}
          </p>
        )}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400 font-mono">
            #{nft.tokenId}
          </span>
          <a
            href={`${BLOCK_EXPLORER_URL}/token/${nft.contractAddress}?a=${nft.tokenId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-400 hover:text-primary-300 transition-colors"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

