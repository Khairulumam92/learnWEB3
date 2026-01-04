import { useState, useEffect } from 'react';
import { NFT } from '@/types/web3';

export function useNFT(address: string | null) {
  const [nfts, setNfts] = useState<NFT[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!address) {
      setNfts([]);
      return;
    }

    const fetchNFTs = async () => {
      setLoading(true);
      setError(null);

      try {
        // Using OpenSea Testnet API for Mumbai
        const response = await fetch(
          `https://testnets-api.opensea.io/api/v2/chain/mumbai/account/${address}/nfts`,
          {
            headers: {
              'X-API-KEY': process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || '',
            },
          }
        );

        if (!response.ok) {
          throw new Error('Gagal mengambil data NFT');
        }

        const data = await response.json();

        const formattedNFTs: NFT[] = data.nfts?.map((nft: any) => ({
          tokenId: nft.identifier || nft.token_id || '',
          name: nft.name || `NFT #${nft.identifier || nft.token_id}`,
          description: nft.description || '',
          image: nft.image_url || nft.image || '/placeholder-nft.svg',
          collection: nft.collection || 'Unknown Collection',
          contractAddress: nft.contract || '',
        })) || [];

        setNfts(formattedNFTs);
      } catch (err: any) {
        console.error('Error fetching NFTs:', err);
        setError(err.message || 'Error mengambil NFT');
        setNfts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNFTs();
  }, [address]);

  return { nfts, loading, error };
}

