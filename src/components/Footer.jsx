import React from 'react';
import logoImg from '../assets/jeje/logo.png';

export default function Footer() {
  const contractAddress = "7RydUhBHnb4Xseqnv65UBgQLJhBkzHagzHJzibV6pump";

  return (
    <footer className="bg-jejeDark py-12 border-t border-jejeGreen/20 text-slate-400 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="JEJE Logo" className="w-8 h-8 rounded-full border border-jejeGreen" />
            <div>
              <span className="text-white font-extrabold text-lg">JEJE ($JEJE)</span>
              <p className="text-xs text-slate-500">Every cycle has its mascot. This time, it's $JEJE.</p>
            </div>
          </div>

          <div className="flex gap-6 font-mono text-xs">
            <a href="https://x.com/jeje_onsol_" target="_blank" rel="noopener noreferrer" className="hover:text-jejeLime">X</a>
            <a href="https://t.me/jeje_onsol" target="_blank" rel="noopener noreferrer" className="hover:text-jejeLime">TELEGRAM</a>
            <a href="https://dexscreener.com/solana/6auKC6md3oBTAgwnCtryVsFcR8sPPCoQjGws7dmfJiy9" target="_blank" rel="noopener noreferrer" className="hover:text-jejeLime">DEXSCREENER</a>
            <a href={`https://solscan.io/token/${contractAddress}`} target="_blank" rel="noopener noreferrer" className="hover:text-jejeLime">SOLSCAN</a>
          </div>

        </div>

        <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-500 space-y-2">
          <p className="font-mono text-[11px] break-all">CA: {contractAddress}</p>
          <p>
            Disclaimer: $JEJE is a meme coin built for entertainment. Nothing on this website constitutes financial advice. Always verify token details before trading.
          </p>
        </div>

      </div>
    </footer>
  );
}

