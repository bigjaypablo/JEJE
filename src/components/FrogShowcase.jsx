import React from 'react';
import logoImg from '../assets/jeje/logo.png';

export default function FrogShowcase() {
  return (
    <section className="py-20 bg-jejeDark relative overflow-hidden border-b border-jejeGreen/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-b from-jejeCard to-jejeDark border border-jejeGreen/30 rounded-3xl p-8 sm:p-12 relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Centerpiece Image */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-jejeGreen/20 rounded-full blur-2xl"></div>
                <img
                  src={logoImg}
                  alt="JEJE Frog Character Showcase"
                  className="w-56 h-56 sm:w-72 sm:h-72 rounded-3xl border-4 border-jejeGreen object-cover relative z-10 shadow-[0_0_30px_rgba(16,185,129,0.3)] transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>

            {/* Left Showcase Copy */}
            <div className="lg:col-span-3 space-y-6 text-center lg:text-right order-2 lg:order-1">
              <div className="bg-jejeDark/80 p-4 rounded-xl border border-jejeGreen/20">
                <p className="font-mono text-xs text-slate-400">IDENTITY</p>
                <p className="text-xl font-black text-white mt-1">SIMPLE FROG.</p>
              </div>

              <div className="bg-jejeDark/80 p-4 rounded-xl border border-jejeGreen/20">
                <p className="font-mono text-xs text-slate-400">VIBE</p>
                <p className="text-xl font-black text-jejeLime mt-1">BIG PERSONALITY.</p>
              </div>
            </div>

            {/* Right Showcase Copy */}
            <div className="lg:col-span-4 space-y-6 text-center lg:text-left order-3">
              <div className="bg-jejeDark/80 p-4 rounded-xl border border-jejeGreen/20">
                <p className="font-mono text-xs text-slate-400">CHAIN</p>
                <p className="text-xl font-black text-solanaGreen mt-1">BUILT FOR SOLANA.</p>
              </div>

              <div className="bg-jejeDark/80 p-4 rounded-xl border border-jejeGreen/20">
                <p className="font-mono text-xs text-slate-400">NAME</p>
                <p className="text-xl font-black text-white mt-1">JEJE ($JEJE).</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

