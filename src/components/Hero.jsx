import React from 'react';

export default function Hero({ bannerImg, pairAddress }) {
  return (
    <section id="narrative" className="relative overflow-hidden pt-8 pb-16 border-b-4 border-black bg-gradient-to-b from-[#080C10] via-[#0F1722] to-[#080C10]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Dynamic Infinite Ticker Banner */}
        <div className="bg-[#FFEA00] text-black border-3 border-black rounded-2xl p-2.5 mb-12 overflow-hidden sticker-shadow -rotate-1">
          <div className="animate-ticker font-mono font-black text-xs uppercase tracking-widest space-x-8">
            <span>🐸 EVERY CYCLE HAS A MASCOT</span>
            <span>•</span>
            <span>THIS TIME IT'S JEJE</span>
            <span>•</span>
            <span>NO UTILITY, JUST PURE MEME ENERGY</span>
            <span>•</span>
            <span>SOLANA CYCLE MASCOT</span>
            <span>•</span>
            <span>EVERY CYCLE HAS A MASCOT</span>
            <span>•</span>
            <span>THIS TIME IT'S JEJE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Narrative */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            <div className="inline-block bg-[#FF007A] text-white font-mono font-black text-xs px-3.5 py-1.5 rounded-xl border-2 border-black sticker-shadow mb-6 transform rotate-1">
              🔥 SOLANA PUMP.FUN ORIGINAL
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white leading-none tracking-tight mb-6 uppercase">
              EVERY CYCLE <br />
              HAS A MASCOT. <br />
              <span className="text-black bg-[#00E676] px-3 py-1 rounded-xl inline-block border-3 border-black sticker-shadow-yellow transform -rotate-1 mt-2">
                THIS TIME, IT'S JEJE.
              </span>
            </h1>

            <div className="bg-[#0F1722] border-3 border-black p-6 rounded-3xl sticker-shadow-lg mb-8 max-w-xl mx-auto lg:mx-0 text-left relative">
              <p className="text-base sm:text-lg text-slate-200 font-bold leading-relaxed">
                A simple frog face. An unforgettable vibe. A meme engineered specifically for this Solana cycle.
              </p>
              <div className="mt-3 text-xs font-mono text-[#FFEA00] font-black uppercase tracking-wider">
                👉 $JEJE IS HERE TO BECOME THE FROG EVERYONE KNOWS.
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={`https://dexscreener.com/solana/${pairAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#00E676] hover:bg-[#FFEA00] text-black font-black text-lg px-8 py-4.5 rounded-2xl border-3 border-black sticker-shadow hover:translate-x-1 hover:translate-y-1 transition-all text-center"
              >
                BUY $JEJE NOW 🐸
              </a>

              <a
                href={`https://dexscreener.com/solana/${pairAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#0F1722] hover:bg-[#080C10] text-white font-black text-lg px-7 py-4.5 rounded-2xl border-3 border-black sticker-shadow text-center"
              >
                LIVE CHART 📈
              </a>
            </div>

          </div>

          {/* Right Mascot Artwork Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Floating Badge */}
              <div className="absolute -top-6 -left-4 bg-[#FFEA00] text-black font-black text-xs px-4 py-2 rounded-xl border-3 border-black z-20 -rotate-6 sticker-shadow">
                LISTEN TO $JEJE! 🎧
              </div>

              <div className="bg-[#0F1722] border-4 border-black p-3 rounded-3xl sticker-shadow-lg animate-float-tilt">
                <div className="relative overflow-hidden rounded-2xl border-2 border-black">
                  <img
                    src={bannerImg}
                    alt="JEJE Banner Artwork"
                    className="w-full h-auto object-cover animate-pulse-glow"
                  />
                </div>
                <div className="mt-3 p-3 bg-[#080C10] rounded-xl border-2 border-black flex items-center justify-between">
                  <span className="text-xs font-mono font-black text-[#00E676]">$JEJE CYCLE MASCOT</span>
                  <span className="text-[10px] font-mono bg-[#FF007A] text-white font-bold px-2 py-0.5 rounded border border-black">
                    100% UNSTOPPABLE
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
