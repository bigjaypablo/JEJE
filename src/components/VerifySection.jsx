import React, { useState } from 'react';

export default function VerifySection({ contractAddress, pairAddress }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contract" className="py-16 bg-[#0F1722] border-b-4 border-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <span className="bg-[#00E676] text-black font-mono font-black text-xs px-3.5 py-1.5 rounded-xl border-2 border-black uppercase sticker-shadow inline-block">
            TRANSPARENCY FIRST
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-3">
            VERIFY THE FROG
          </h2>
        </div>

        <div className="bg-[#080C10] border-4 border-black rounded-3xl p-6 sm:p-8 sticker-shadow-lg">
          
          <div className="grid grid-cols-3 gap-3 mb-6 font-mono text-center">
            <div className="bg-[#0F1722] p-3 rounded-xl border-2 border-black">
              <p className="text-[10px] text-slate-400 font-bold">TICKER</p>
              <p className="text-base font-black text-[#00E676] mt-0.5">$JEJE</p>
            </div>
            <div className="bg-[#0F1722] p-3 rounded-xl border-2 border-black">
              <p className="text-[10px] text-slate-400 font-bold">CHAIN</p>
              <p className="text-base font-black text-[#FFEA00] mt-0.5">Solana</p>
            </div>
            <div className="bg-[#0F1722] p-3 rounded-xl border-2 border-black">
              <p className="text-[10px] text-slate-400 font-bold">TAX</p>
              <p className="text-base font-black text-[#FF007A] mt-0.5">0% / 0%</p>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-mono font-bold text-slate-300 mb-2">
              CONTRACT ADDRESS (SOLANA CA)
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#0F1722] p-3.5 rounded-2xl border-3 border-black">
              <code className="font-mono text-xs sm:text-sm text-[#00E676] break-all text-center sm:text-left flex-1 font-bold">
                {contractAddress}
              </code>
              <button
                onClick={handleCopy}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs border-2 border-black sticker-shadow transition-all ${
                  copied 
                    ? 'bg-[#FFEA00] text-black' 
                    : 'bg-[#00E676] text-black hover:bg-[#FFEA00]'
                }`}
              >
                {copied ? 'COPIED ✓' : 'COPY CA'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={`https://solscan.io/token/${contractAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0F1722] border-2 border-black hover:bg-[#00E676] hover:text-black text-white font-black p-3.5 rounded-2xl text-center text-xs transition-all sticker-shadow"
            >
              SOLSCAN EXPLORER ↗
            </a>
            <a
              href={`https://dexscreener.com/solana/${pairAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0F1722] border-2 border-black hover:bg-[#FFEA00] hover:text-black text-white font-black p-3.5 rounded-2xl text-center text-xs transition-all sticker-shadow"
            >
              DEXSCREENER PAIR ↗
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
