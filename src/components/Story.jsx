import React from 'react';
import { ShieldAlert, Zap, Users } from 'lucide-react';

export default function Story() {
  const storyCards = [
    {
      icon: <Zap className="w-7 h-7 text-jejeLime" />,
      title: "THE CYCLE",
      desc: "Crypto cycles are defined by characters that capture the exact energy of the market."
    },
    {
      icon: <Users className="w-7 h-7 text-jejeGreen" />,
      title: "THE MASCOT",
      desc: "This time, Solana gets JEJE. A simple frog face that cuts through all the noise."
    },
    {
      icon: <ShieldAlert className="w-7 h-7 text-solanaGreen" />,
      title: "THE MISSION",
      desc: "No fake utility promises. Just a recognizable meme built to become the frog everyone knows."
    }
  ];

  return (
    <section id="story" className="py-20 bg-jejeCard/30 border-b border-jejeGreen/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-jejeLime font-mono text-sm tracking-widest uppercase">Meme Story</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-2 mb-4">
            THE FROG HAS ARRIVED.
          </h2>
          <blockquote className="text-lg italic text-slate-300 border-l-4 border-jejeGreen pl-4 my-4 text-left sm:text-center sm:border-l-0 sm:pl-0">
            «Every cycle has its mascot. This time, it’s $JEJE.»
          </blockquote>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {storyCards.map((card, index) => (
            <div 
              key={index} 
              className="bg-jejeCard border border-jejeGreen/20 p-8 rounded-2xl hover:border-jejeGreen/60 transition-all duration-300 relative group"
            >
              <div className="bg-jejeDark/80 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-jejeGreen/30 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

