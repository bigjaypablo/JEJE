import React from 'react';

export default function CommunityFooter({ logoImg }) {
  return (
    <footer className="py-12 px-4 max-w-4xl mx-auto border-t-4 border-black">
      
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-white uppercase">
          JOIN THE JEJE COMMUNITY
        </h2>
        <p className="text-xs font-mono text-slate-400 mt-1">Plug into the official channels</p>
      </div>

      {/* Gig Poster Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
        <a
          href="https://x.com/jeje_onsol_"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FFE600] text-black border-4 border-black p-6 -rotate-1 brutal-shadow hover:rotate-0 transition-transform"
        >
          <div className="font-mono text-xs font-bold uppercase mb-2">PROMO CHANNEL 01</div>
          <div className="text-2xl font-black uppercase mb-1">X / TWITTER ↗</div>
          <div className="text-xs font-mono">@jeje_onsol_</div>
        </a>

        <a
          href="https://t.me/jeje_onsol"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#00D06C] text-black border-4 border-black p-6 rotate-1 brutal-shadow hover:rotate-0 transition-transform"
        >
          <div className="font-mono text-xs font-bold uppercase mb-2">COMMUNITY HUB 02</div>
          <div className="text-2xl font-black uppercase mb-1">TELEGRAM ↗</div>
          <div className="text-xs font-mono">t.me/jeje_onsol</div>
        </a>
      </div>

      {/* Bottom Disclaimer */}
      <div className="text-center text-[10px] font-mono text-slate-500 space-y-2">
        <p>JEJE ($JEJE) IS A MEME MASCOT COIN CREATED FOR ENTERTAINMENT ON SOLANA.</p>
        <p>© 2026 JEJE ON SOLANA. ALL RIGHTS RESERVED.</p>
      </div>

    </footer>
  );
}
