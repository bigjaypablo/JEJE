import React, { useState } from 'react';

export default function FloatingLogoWidget({ logoImg, pairAddress, contractAddress }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      
      {/* Expanded Quick Action Popup */}
      {isOpen && (
        <div className="mb-3 bg-[#181E29] border-4 border-black p-4 rounded-none brutal-shadow-yellow text-center space-y-2.5 w-60 animate-in fade-in slide-in-from-bottom-3">
          <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-2">
            <span className="font-mono text-[10px] font-black text-[#FFE600] uppercase">⚡ QUICK $JEJE HUB</span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white bg-black px-1.5 py-0.5 text-xs font-black border border-white"
            >
              ✕
            </button>
          </div>

          <a
            href={`https://dexscreener.com/solana/${pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#00D06C] text-black font-black text-xs py-2.5 border-2 border-black brutal-shadow hover:bg-[#FFE600] transition-colors"
          >
            🐸 BUY $JEJE NOW
          </a>

          <a
            href={`https://dexscreener.com/solana/${pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#FFE600] text-black font-black text-xs py-2 border-2 border-black brutal-shadow"
          >
            📈 VIEW DEX CHART
          </a>

          <button
            onClick={handleCopy}
            className="w-full bg-black text-[#00D06C] font-mono font-bold text-[11px] py-2 border-2 border-black"
          >
            {copied ? "✓ CA COPIED!" : "📋 COPY CONTRACT"}
          </button>
        </div>
      )}

      {/* Floating Logo Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group focus:outline-none"
      >
        <div className="w-16 h-16 rounded-full border-4 border-black bg-[#00D06C] p-0.5 brutal-shadow-yellow hover:scale-110 active:scale-95 transition-transform flex items-center justify-center overflow-hidden">
          <img 
            src={logoImg} 
            alt="JEJE Floating Logo" 
            className="w-full h-full object-cover rounded-full" 
          />
        </div>
        <span className="absolute -top-2 -right-1 bg-[#FF0055] text-white text-[9px] font-black font-mono px-1.5 py-0.5 border border-black rotate-12">
          $JEJE
        </span>
      </button>

    </div>
  );
}
