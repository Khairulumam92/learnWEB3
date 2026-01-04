import { ethers } from 'ethers';
import { MUMBAI_NETWORK, REQUIRED_CHAIN_ID } from './constants';

export async function requestNetworkSwitch(): Promise<boolean> {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: `0x${REQUIRED_CHAIN_ID.toString(16)}` }],
    });
    return true;
  } catch (switchError: any) {
    if (switchError.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [MUMBAI_NETWORK],
        });
        return true;
      } catch (addError) {
        console.error('Error adding network:', addError);
        return false;
      }
    } else {
      console.error('Error switching network:', switchError);
      return false;
    }
  }
}

export async function getProvider(): Promise<ethers.BrowserProvider | null> {
  if (typeof window !== 'undefined' && window.ethereum) {
    return new ethers.BrowserProvider(window.ethereum);
  }
  return null;
}

export async function getSigner(): Promise<ethers.JsonRpcSigner | null> {
  const provider = await getProvider();
  if (!provider) return null;
  return provider.getSigner();
}

export function isValidAddress(address: string): boolean {
  return ethers.isAddress(address);
}

export function parseEther(amount: string): bigint {
  return ethers.parseEther(amount);
}

export function formatEther(amount: bigint): string {
  return ethers.formatEther(amount);
}

declare global {
  interface Window {
    ethereum?: any;
  }
}

