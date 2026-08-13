import React, { useState } from 'react';
import { Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';

export default function TokenSection() {
  const [copied, setCopied] = useState(false);
  const contractAddress = "7RydUhBHnb4Xseqnv65UBgQLJhBkzHagzHJzibV6pump";
  const pairAddress = "6auKC6md3oBTAgwnCtryVsFcR8sPPCoQjGws7dmfJiy9";

  const handleCopy = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="verify" className="py-20 bg-jejeCard/20 border-b border-jejeGreen/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-jejeGreen/10 border border-jejeGreen/30 text-jejeLime text-xs font-mono mb-3">
            <ShieldCheck className="w-4 h-4" /> DON'T TRUST. VERIFY.
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            CHECK THE FROG. VERIFY THE TOKEN.
          </h2>
        </div>

        {/* Contract Box */}
        <div className="bg-jejeCard border border-jejeGreen/30 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8 pb-6 border-b border-jejeGreen/15 text-center">
            <div>
              <p className="text-xs text-slate-400 font-mono">TOKEN TICKER</p>
              <p className="text-lg font-extrabold text-white mt-1">$JEJE</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-mono">NETWORK</p>
              <p className="text-lg font-extrabold text-solanaGreen mt-1">Solana</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs text-slate-400 font-mono">PLATFORM</p>
              <p className="text-lg font-extrabold text-jejeLime mt-1">Pump.fun</p>
            </div>
          </div>

          {/* CA Box */}
          <div className="mb-6">
            <label className="block text-xs text-slate-400 font-mono mb-2">
              CONTRACT ADDRESS (CA)
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-jejeDark p-3.5 rounded-xl border border-jejeGreen/20">
              <code className="font-mono text-sm text-jejeLime break-all text-center sm:text-left flex-1">
                {contractAddress}
              </code>
              <button
                onClick={handleCopy}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                  copied 
                    ? 'bg-jejeLime text-jejeDark' 
                    : 'bg-jejeGreen text-jejeDark hover:bg-jejeLime'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" /> COPIED ✓
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> COPY CA
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Verification Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <a
              href={`https://solscan.io/token/${contractAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-jejeDark border border-jejeGreen/20 hover:border-jejeGreen/50 text-slate-200 font-semibold p-3.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
            >
              VERIFY ON SOLSCAN <ExternalLink className="w-4 h-4 text-jejeGreen" />
            </a>

            <a
              href={`https://dexscreener.com/solana/${pairAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-jejeDark border border-jejeGreen/20 hover:border-jejeGreen/50 text-slate-200 font-semibold p-3.5 rounded-xl flex items-center justify-center gap-2 text-sm transition-colors"
            >
              VIEW CHART ON DEXSCREENER <ExternalLink className="w-4 h-4 text-jejeLime" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

