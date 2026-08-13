import React from 'react';
import logoImg from './assets/jeje/logo.png';
import bannerImg from './assets/jeje/banner.jpg';

import CassetteHero from './components/CassetteHero';
import TracklistSection from './components/TracklistSection';
import SoundboardVerify from './components/SoundboardVerify';
import CommunityFooter from './components/CommunityFooter';
import FloatingLogoWidget from './components/FloatingLogoWidget';

export default function App() {
  const contractAddress = "7RydUhBHnb4Xseqnv65UBgQLJhBkzHagzHJzibV6pump";
  const pairAddress = "6auKC6md3oBTAgwnCtryVsFcR8sPPCoQjGws7dmfJiy9";

  return (
    <div className="min-h-screen relative pb-12">
      
      {/* Continuous Marquee Scrolling Header Ticker */}
      <div className="bg-[#FFE600] text-black font-mono font-black text-xs py-2 border-b-4 border-black overflow-hidden whitespace-nowrap">
        <div className="animate-marquee tracking-widest uppercase">
          <span className="mx-4">NOW PLAYING: $JEJE — THE FROG MASCOT OF THIS SOLANA CYCLE • NO TAX • PUMP.FUN ORIGINAL</span>
          <span className="mx-4">NOW PLAYING: $JEJE — THE FROG MASCOT OF THIS SOLANA CYCLE • NO TAX • PUMP.FUN ORIGINAL</span>
        </div>
      </div>

      {/* Main Sections */}
      <CassetteHero bannerImg={bannerImg} pairAddress={pairAddress} />
      <TracklistSection />
      <SoundboardVerify contractAddress={contractAddress} pairAddress={pairAddress} />
      <CommunityFooter logoImg={logoImg} />

      {/* Interactive Sticky Floating Logo Widget */}
      <FloatingLogoWidget 
        logoImg={logoImg} 
        pairAddress={pairAddress} 
        contractAddress={contractAddress} 
      />

    </div>
  );
}
