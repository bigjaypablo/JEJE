import React from 'react';

export default function StorySection() {
  return (
    <section id="story" className="py-20 bg-[#0A0E14] border-b-2 border-black relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-[#FFE600] text-black font-mono font-black text-xs px-3 py-1 rounded border border-black uppercase rotate-1 inline-block mb-3">
            THE FROG MANIFESTO
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white">
            THE FROG HAS ARRIVED.
          </h2>
          <p className="text-lg text-slate-400 mt-3 italic">
            «Every cycle has its mascot. This time, it’s $JEJE.»
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#121824] border-2 border-black p-8 rounded-3xl meme-shadow relative group">
            <div className="w-12 h-12 bg-[#00D06C] text-black font-black text-xl rounded-xl border-2 border-black flex items-center justify-center mb-6 meme-shadow">
              01
            </div>
            <h3 className="text-2xl font-black text-white mb-3">THE CYCLE</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Crypto cycles are always defined by iconic characters that capture the exact spirit and humor of the market.
            </p>
          </div>

          <div className="bg-[#121824] border-2 border-black p-8 rounded-3xl meme-shadow relative group transform -rotate-1">
            <div className="w-12 h-12 bg-[#FFE600] text-black font-black text-xl rounded-xl border-2 border-black flex items-center justify-center mb-6 meme-shadow">
              02
            </div>
            <h3 className="text-2xl font-black text-[#FFE600] mb-3">THE MASCOT</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              This cycle, Solana gets JEJE. A simple frog face with instantly recognizable energy that cuts through the chaos.
            </p>
          </div>

          <div className="bg-[#121824] border-2 border-black p-8 rounded-3xl meme-shadow relative group">
            <div className="w-12 h-12 bg-[#14F195] text-black font-black text-xl rounded-xl border-2 border-black flex items-center justify-center mb-6 meme-shadow">
              03
            </div>
            <h3 className="text-2xl font-black text-white mb-3">THE MISSION</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              No fake roadmap utility. Just a legendary frog meme built on Solana to become the face everyone knows.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
