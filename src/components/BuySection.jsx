import React from 'react';
import { ExternalLink } from 'lucide-react';
import logoImg from '../assets/jeje/logo.png';

export default function BuySection() {
  return (
    <section className="py-20 bg-jejeDark relative border-b border-jejeGreen/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="bg-gradient-to-r from-jejeGreen/10 via-jejeCard to-jejeGreen/10 border-2 border-jejeGreen/40 rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-2xl">
          
          <img 
            src={logoImg} 
            alt="JEJE Frog" 
            className="w-20 h-20 rounded-full border-2 border-jejeLime mx-auto mb-6 shadow-md"
          />

          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            READY TO MEET THE MASCOT?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-lg mx-auto">
            Trade directly on DexScreener / Pump.fun on the Solana network. No complicated steps.
          </p>

          <a
            href="https://dexscreener.com/solana/6auKC6md3oBTAgwnCtryVsFcR8sPPCoQjGws7dmfJiy9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-jejeGreen hover:bg-jejeLime text-jejeDark font-black text-xl px-10 py-5 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.6)] hover:shadow-[0_0_40px_rgba(134,239,172,0.9)] transition-all transform hover:scale-105"
          >
            BUY $JEJE NOW
            <ExternalLink className="w-6 h-6" />
          </a>

        </div>

      </div>
    </section>
  );
}

