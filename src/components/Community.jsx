import React from 'react';
import { Send, TrendingUp } from 'lucide-react';

export default function Community() {
  return (
    <section id="community" className="py-20 bg-jejeCard/30 border-b border-jejeGreen/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <span className="text-jejeLime font-mono text-sm tracking-widest uppercase">JOIN THE MOVEMENT</span>
        <h2 className="text-3xl sm:text-5xl font-black text-white mt-2 mb-12">
          THE FROG NEEDS A CROWD.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          
          {/* X / Twitter */}
          <a
            href="https://x.com/jeje_onsol_"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-jejeCard border border-jejeGreen/20 hover:border-jejeGreen p-8 rounded-2xl transition-all hover:-translate-y-1 group"
          >
            <div className="bg-jejeDark w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 border border-jejeGreen/30 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5 fill-jejeLime" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">X (TWITTER)</h3>
            <p className="text-xs text-slate-400 font-mono mb-4">@jeje_onsol_</p>
            <span className="text-jejeGreen font-bold text-sm underline group-hover:text-jejeLime">FOLLOW JEJE →</span>
          </a>

          {/* Telegram */}
          <a
            href="https://t.me/jeje_onsol"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-jejeCard border border-jejeGreen/20 hover:border-jejeGreen p-8 rounded-2xl transition-all hover:-translate-y-1 group"
          >
            <div className="bg-jejeDark w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 border border-jejeGreen/30 group-hover:scale-110 transition-transform">
              <Send className="w-6 h-6 text-jejeGreen" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">TELEGRAM</h3>
            <p className="text-xs text-slate-400 font-mono mb-4">t.me/jeje_onsol</p>
            <span className="text-jejeGreen font-bold text-sm underline group-hover:text-jejeLime">JOIN TELEGRAM →</span>
          </a>

          {/* DexScreener Chart */}
          <a
            href="https://dexscreener.com/solana/6auKC6md3oBTAgwnCtryVsFcR8sPPCoQjGws7dmfJiy9"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-jejeCard border border-jejeGreen/20 hover:border-jejeGreen p-8 rounded-2xl transition-all hover:-translate-y-1 group"
          >
            <div className="bg-jejeDark w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 border border-jejeGreen/30 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6 text-solanaGreen" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">DEXSCREENER</h3>
            <p className="text-xs text-slate-400 font-mono mb-4">Chart & Pair</p>
            <span className="text-jejeGreen font-bold text-sm underline group-hover:text-jejeLime">WATCH CHART →</span>
          </a>

        </div>

      </div>
    </section>
  );
}
