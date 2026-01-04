'use client';

import React, { useState, useEffect } from 'react';
import { useWeb3 } from '@/context/Web3Context';
import { WalletConnect } from '@/components/Wallet/WalletConnect';
import { WalletInfo } from '@/components/Wallet/WalletInfo';
import { NetworkSwitch } from '@/components/Wallet/NetworkSwitch';
import { SendTransaction } from '@/components/Transaction/SendTransaction';
import { NFTGallery } from '@/components/NFT/NFTGallery';
import { ParallaxBackground } from '@/components/UI/ParallaxBackground';
import { Particles } from '@/components/UI/Particles';
import { Moon, Sun, Wallet, Sparkles, Shield, Zap } from 'lucide-react';

export default function Home() {
  const { wallet } = useWeb3();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', String(newDarkMode));
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 via-purple-900/20 to-cyan-900/30 transition-colors duration-300 relative overflow-hidden">
      <ParallaxBackground />
      <Particles />
      
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-cyan-500/20 shadow-lg shadow-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-cyan-500 via-purple-500 to-pink-500 rounded-xl shadow-lg shadow-cyan-500/50 animate-float animate-pulse-glow">
                <Zap className="h-6 w-6 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent animate-gradient">
                  WEB3 Platform
                </h1>
                <p className="text-xs text-cyan-400/70">
                  Decentralized Finance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm hover:scale-110 hover:rotate-12"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 text-yellow-400 animate-spin-slow" />
                ) : (
                  <Moon className="h-5 w-5 text-cyan-400 animate-wiggle" />
                )}
              </button>
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        {!wallet.isConnected && (
          <div className="text-center py-24 md:py-32 animate-fade-in">
            <div className="inline-block p-6 bg-gradient-to-br from-cyan-500/30 via-purple-500/30 to-pink-500/30 backdrop-blur-xl rounded-3xl mb-8 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 animate-float animate-pulse-glow relative overflow-hidden group">
              <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <Sparkles className="h-20 w-20 text-cyan-400 relative z-10 animate-pulse" />
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-300 via-purple-300 via-pink-300 to-rose-300 bg-clip-text text-transparent animate-gradient drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">
              Your Gateway to WEB3
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up">
              Seamlessly manage your digital assets, execute transactions, and explore your NFT collection
              on the decentralized web.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm md:text-base mb-12">
              <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/20 animate-slide-in-left">
                <Shield className="h-5 w-5 text-green-400 animate-pulse" />
                <span className="text-green-300">Secure & Decentralized</span>
              </div>
              <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-br from-yellow-500/10 to-amber-500/10 backdrop-blur-sm rounded-xl border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-yellow-500/20 animate-slide-up">
                <Zap className="h-5 w-5 text-yellow-400 animate-bounce-slow" />
                <span className="text-yellow-300">Lightning Fast</span>
              </div>
              <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20 animate-slide-in-right">
                <Wallet className="h-5 w-5 text-cyan-400 animate-float" />
                <span className="text-cyan-300">Multi-Chain Support</span>
              </div>
            </div>
            <div className="text-cyan-400/70 text-sm animate-pulse">
              Connect your wallet to get started
            </div>
          </div>
        )}

        {/* Error Message */}
        {wallet.error && (
          <div className="mb-6 p-4 bg-gradient-to-br from-red-500/10 to-rose-500/10 backdrop-blur-xl border border-red-500/30 rounded-xl animate-scale-in shadow-lg shadow-red-500/10">
            <p className="text-red-300 animate-pulse">{wallet.error}</p>
          </div>
        )}

        {/* Network Switch Warning */}
        {wallet.isConnected && <NetworkSwitch />}

        {/* Dashboard Grid */}
        {wallet.isConnected && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 mt-6">
            {/* Wallet Info - Takes 1 column */}
            <div className="lg:col-span-1">
              <WalletInfo />
            </div>

            {/* Send Transaction - Takes 2 columns */}
            <div className="lg:col-span-2">
              <SendTransaction />
            </div>
          </div>
        )}

        {/* NFT Gallery */}
        {wallet.isConnected && (
          <div className="mt-8">
            <NFTGallery />
          </div>
        )}
      </main>

        {/* Footer */}
      <footer className="mt-24 border-t border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">
              Built on Polygon Network • Powered by Blockchain Technology
            </p>
            <p className="text-sm text-gray-500">
              Secure • Transparent • Decentralized
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

