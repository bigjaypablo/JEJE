import React, { useState } from 'react';

export default function ShowcaseSection({ logoImg }) {
  const [activeTab, setActiveTab] = useState('vibe');

  const content = {
    vibe: "JEJE doesn't overcomplicate things. While other tokens pitch complex roadmaps, JEJE simply sits back, listens to music, and lets the community build the hype.",
    solana: "Launched directly on Solana via Pump.fun with instant liquidity, zero tax, and raw community backing.",
    lore: "Every crypto cycle selects its champion mascot. First Doge, then Pepe, and now JEJE takes the throne for Solana's expansion phase."
  };

  return (
    <section id="mascot" className="py-16 bg-[#080C10] border-b-4 border-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <span className="bg-[#FF007A] text-white font-mono font-black text-xs px-3.5 py-1.5 rounded-xl border-2 border-black uppercase sticker-shadow inline-block rotate-1">
            CHARACTER DOSSIER
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-3">
            MEET THE MASCOT
          </h2>
        </div>

        <div className="bg-[#0F1722] border-4 border-black rounded-3xl p-6 sm:p-10 sticker-shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Avatar Frame */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="relative group">
              <img
                src={logoImg}
                alt="JEJE Avatar"
                className="w-52 h-52 rounded-3xl border-4 border-black sticker-shadow-yellow object-cover bg-[#00E676] p-1 transform -rotate-3 group-hover:rotate-0 transition-transform duration-300"
              />
              <div className="absolute -bottom-3 -right-2 bg-[#FFEA00] text-black font-black text-xs px-3 py-1 rounded-xl border-2 border-black sticker-shadow">
                JEJE #001 🐸
              </div>
            </div>
          </div>

          {/* Interactive Info Panel */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Tabs */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('vibe')}
                className={`px-4 py-2 rounded-xl font-black text-xs border-2 border-black sticker-shadow transition-all ${
                  activeTab === 'vibe' ? 'bg-[#00E676] text-black' : 'bg-[#080C10] text-white'
                }`}
              >
                THE VIBE
              </button>
              <button
                onClick={() => setActiveTab('solana')}
                className={`px-4 py-2 rounded-xl font-black text-xs border-2 border-black sticker-shadow transition-all ${
                  activeTab === 'solana' ? 'bg-[#FFEA00] text-black' : 'bg-[#080C10] text-white'
                }`}
              >
                SOLANA ORIGIN
              </button>
              <button
                onClick={() => setActiveTab('lore')}
                className={`px-4 py-2 rounded-xl font-black text-xs border-2 border-black sticker-shadow transition-all ${
                  activeTab === 'lore' ? 'bg-[#FF007A] text-white' : 'bg-[#080C10] text-white'
                }`}
              >
                CYCLE LORE
              </button>
            </div>

            {/* Content Display */}
            <div className="bg-[#080C10] border-3 border-black p-6 rounded-2xl min-h-[120px] flex items-center">
              <p className="text-slate-200 font-medium text-sm sm:text-base leading-relaxed">
                {content[activeTab]}
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-3 font-mono text-xs font-bold">
              <div className="bg-[#080C10] border-2 border-black p-3 rounded-xl flex items-center justify-between">
                <span className="text-slate-400">FAVORITE:</span>
                <span className="text-[#00E676]">HEADPHONES ON</span>
              </div>
              <div className="bg-[#080C10] border-2 border-black p-3 rounded-xl flex items-center justify-between">
                <span className="text-slate-400">ENERGY:</span>
                <span className="text-[#FFEA00]">UNBOTHERED</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
