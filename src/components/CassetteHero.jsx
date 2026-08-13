import React, { useState } from 'react';

export default function CassetteHero({ bannerImg, pairAddress }) {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section className="pt-4 pb-10 px-4 max-w-4xl mx-auto">
      
      {/* Tape Deck Envelope */}
      <div className="bg-[#181E29] border-4 border-black p-4 sm:p-8 rounded-none brutal-shadow-green relative">
        
        {/* Top Metallic Screws / Retro Bar */}
        <div className="flex justify-between items-center mb-4 pb-3 border-b-4 border-black font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-black inline-block animate-pulse"></span>
            <span className="font-black text-[#00D06C] uppercase tracking-wider">ON AIR [JEJE-FM]</span>
          </div>
          <div className="bg-[#FFE600] text-black px-2.5 py-0.5 font-black border-2 border-black rotate-1">
            SOLANA TAPE #001
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Crystal Clear Banner Image */}
          <div className="md:col-span-6 space-y-3">
            
            <div className="border-4 border-black bg-black p-1 brutal-shadow">
              <img 
                src={bannerImg} 
                alt="JEJE Mascot Banner" 
                className="w-full h-auto object-contain rounded-none display-block"
              />
            </div>

            {/* Deck Play Controls */}
            <div className="flex gap-2">
              <button 
                onClick={() => setIsPlaying(!isPlaying)} 
                className="flex-1 bg-[#FFE600] text-black font-black py-2.5 border-2 border-black text-xs active:translate-y-0.5 brutal-shadow"
              >
                {isPlaying ? "⏸ PAUSE" : "▶ PLAY"}
              </button>
              <a 
                href={`https://dexscreener.com/solana/${pairAddress}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#00D06C] text-black font-black py-2.5 border-2 border-black text-xs text-center active:translate-y-0.5 brutal-shadow"
              >
                ⏩ BUY $JEJE
              </a>
            </div>

          </div>

          {/* Narrative Content */}
          <div className="md:col-span-6 space-y-4">
            <div className="bg-[#FFE600] text-black border-2 border-black p-2.5 font-black text-xs uppercase -rotate-1 brutal-shadow">
              "EVERY CYCLE HAS A MASCOT. THIS TIME IT'S JEJE."
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white uppercase leading-tight">
              THE FROG EVERYONE <br />
              <span className="bg-[#00D06C] text-black px-2 py-0.5 inline-block border-2 border-black mt-1 rotate-1">
                IS LISTENING TO.
              </span>
            </h1>

            <p className="text-xs text-slate-300 font-mono leading-relaxed bg-[#0A0E14] border-2 border-black p-3.5">
              JEJE is sitting back with his headphones plugged into Solana, pumping beats while the rest of the market makes noise.
            </p>

            <div className="flex gap-2 font-mono">
              <span className="bg-[#FF0055] text-white font-black text-[10px] px-2.5 py-1 border-2 border-black -rotate-1">
                PUMP.FUN ORIGIN
              </span>
              <span className="bg-white text-black font-black text-[10px] px-2.5 py-1 border-2 border-black rotate-1">
                0% TAX / LOCKED
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
