import React, { useState } from 'react';

export default function Navbar({ logoImg, pairAddress }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#080C10]/90 backdrop-blur-md border-b-4 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with interactive wiggle */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <img 
                src={logoImg} 
                alt="JEJE Logo" 
                className="w-13 h-13 rounded-2xl border-3 border-black sticker-shadow bg-[#00E676] p-0.5 group-hover:rotate-12 transition-transform duration-300" 
              />
              <span className="absolute -top-2 -right-2 bg-[#FFEA00] text-black text-[9px] font-black px-1.5 py-0.5 rounded border border-black rotate-12">
                SOL
              </span>
            </div>
            <div>
              <span className="font-black text-2xl tracking-tight text-white flex items-center gap-1.5">
                JEJE <span className="text-[#00E676]">$JEJE</span>
              </span>
              <p className="text-[10px] text-[#FFEA00] font-mono font-bold tracking-widest uppercase">
                FROG MASCOT CYCLE
              </p>
            </div>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6 font-black text-xs tracking-wider">
            <a href="#narrative" className="px-3 py-1.5 rounded-lg bg-[#0F1722] border-2 border-black hover:bg-[#00E676] hover:text-black transition-all sticker-shadow">NARRATIVE</a>
            <a href="#mascot" className="px-3 py-1.5 rounded-lg bg-[#0F1722] border-2 border-black hover:bg-[#FFEA00] hover:text-black transition-all sticker-shadow">MEET JEJE</a>
            <a href="#contract" className="px-3 py-1.5 rounded-lg bg-[#0F1722] border-2 border-black hover:bg-[#FF007A] hover:text-white transition-all sticker-shadow">CA VERIFY</a>
            <a href="#community" className="px-3 py-1.5 rounded-lg bg-[#0F1722] border-2 border-black hover:bg-[#00E676] hover:text-black transition-all sticker-shadow">JOIN ARMY</a>
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <a
              href={`https://dexscreener.com/solana/${pairAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00E676] hover:bg-[#FFEA00] text-black font-black px-6 py-3 rounded-2xl border-3 border-black sticker-shadow hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-sm flex items-center gap-2 group"
            >
              <span>SWAP $JEJE</span>
              <span className="group-hover:translate-x-1 transition-transform">🐸</span>
            </a>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-[#FFEA00] border-3 border-black p-2.5 rounded-xl text-black font-black text-lg sticker-shadow"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-[#0F1722] border-b-4 border-black px-6 py-6 space-y-3 font-black">
          <a href="#narrative" onClick={() => setIsOpen(false)} className="block p-3 rounded-xl bg-[#080C10] border-2 border-black text-white hover:text-[#00E676]">NARRATIVE</a>
          <a href="#mascot" onClick={() => setIsOpen(false)} className="block p-3 rounded-xl bg-[#080C10] border-2 border-black text-white hover:text-[#FFEA00]">MEET JEJE</a>
          <a href="#contract" onClick={() => setIsOpen(false)} className="block p-3 rounded-xl bg-[#080C10] border-2 border-black text-white hover:text-[#FF007A]">VERIFY CA</a>
          <a href="#community" onClick={() => setIsOpen(false)} className="block p-3 rounded-xl bg-[#080C10] border-2 border-black text-white hover:text-[#00E676]">JOIN ARMY</a>
          <a
            href={`https://dexscreener.com/solana/${pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-[#00E676] text-black font-black py-4 rounded-xl border-3 border-black sticker-shadow text-base mt-4"
          >
            TRADE ON PUMP.FUN 🚀
          </a>
        </div>
      )}
    </header>
  );
}
