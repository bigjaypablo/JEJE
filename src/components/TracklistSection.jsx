import React, { useState } from 'react';

export default function TracklistSection() {
  const [activeTrack, setActiveTrack] = useState(0);

  const tracks = [
    { title: "SIDE A - TRACK 01: THE MASCOT NARRATIVE", duration: "2:45", desc: "Every cycle selects one champion frog. Doge had 2021, Pepe had 2023, and JEJE takes the headphones for the 2026 Solana cycle." },
    { title: "SIDE A - TRACK 02: HEADPHONES ON, NOISE OFF", duration: "3:12", desc: "No pitch decks. No fake utility promises. Just organic community takeover powered by pure meme rhythm." },
    { title: "SIDE B - TRACK 03: SOLANA SPEED BASS", duration: "1:58", desc: "Built straight on Pump.fun with instant liquidity and high-frequency trading energy." },
  ];

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="bg-[#212936] border-4 border-black p-6 sm:p-8 brutal-shadow-yellow">
        
        <div className="flex items-center justify-between border-b-4 border-black pb-4 mb-6">
          <h2 className="text-2xl font-black text-white uppercase tracking-tight">
            📻 ALBUM TRACKLIST & LORE
          </h2>
          <span className="bg-[#00D06C] text-black font-mono text-xs font-black px-2.5 py-1 border-2 border-black">
            STEREO
          </span>
        </div>

        {/* Track List Items */}
        <div className="space-y-3 mb-6">
          {tracks.map((track, idx) => (
            <div 
              key={idx}
              onClick={() => setActiveTrack(idx)}
              className={`border-3 border-black p-4 cursor-pointer transition-all flex items-center justify-between ${
                activeTrack === idx ? 'bg-[#FFE600] text-black translate-x-2' : 'bg-[#0A0E14] text-white hover:bg-[#121824]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono font-black text-sm">0{idx + 1}.</span>
                <span className="font-black text-xs sm:text-sm uppercase">{track.title}</span>
              </div>
              <span className="font-mono text-xs font-bold">{track.duration}</span>
            </div>
          ))}
        </div>

        {/* Selected Track Audio Note Box */}
        <div className="bg-[#0A0E14] border-3 border-black p-4 text-xs font-mono text-[#00D06C]">
          <p className="text-white font-bold mb-1">PROGRAM NOTE:</p>
          <p>{tracks[activeTrack].desc}</p>
        </div>

      </div>
    </section>
  );
}
