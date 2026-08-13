import React, { useState } from 'react';

export default function SoundboardVerify({ contractAddress, pairAddress }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="bg-[#121824] border-4 border-black p-6 sm:p-8 brutal-shadow-green">
        
        <div className="text-center mb-8">
          <span className="bg-[#FF0055] text-white font-mono font-black text-xs px-3 py-1 border-2 border-black rotate-1 inline-block">
            DJ PUMP PAD
          </span>
          <h2 className="text-3xl font-black text-white uppercase mt-2">
            VERIFY CONTRACT (CA)
          </h2>
        </div>

        {/* CA Copy Drum Pad Interface */}
        <div className="bg-[#0A0E14] border-3 border-black p-6 text-center space-y-4 mb-6">
          <p className="text-xs font-mono text-slate-400 font-bold uppercase">
            SOLANA CONTRACT ADDRESS
          </p>
          
          <div className="bg-black border-2 border-[#00D06C] p-4 text-[#00D06C] font-mono text-xs sm:text-sm font-bold break-all">
            {contractAddress}
          </div>

          <button
            onClick={handleCopy}
            className={`w-full py-4 border-3 border-black font-black text-base transition-all brutal-shadow ${
              copied ? 'bg-[#FFE600] text-black' : 'bg-[#00D06C] text-black hover:bg-[#FFE600]'
            }`}
          >
            {copied ? '✓ CA COPIED TO CLIPBOARD' : '🎛 PRESS PAD TO COPY CA'}
          </button>
        </div>

        {/* External Explorer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center font-black text-xs">
          <a
            href={`https://dexscreener.com/solana/${pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#FFE600] text-black p-3.5 border-3 border-black brutal-shadow hover:translate-y-1"
          >
            DEXSCREENER CHART ↗
          </a>
          <a
            href={`https://solscan.io/token/${contractAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#00D06C] text-black p-3.5 border-3 border-black brutal-shadow hover:translate-y-1"
          >
            SOLSCAN EXPLORER ↗
          </a>
        </div>

      </div>
    </section>
  );
}
