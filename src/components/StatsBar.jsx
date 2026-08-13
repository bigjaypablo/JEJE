import React from 'react';

export default function StatsBar() {
  return (
    <section className="py-8 bg-[#00D06C] text-black border-b-2 border-black">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono font-black text-xs uppercase tracking-wider bg-black text-white px-2.5 py-1 rounded">
            SUPPLIED SNAPSHOT METRICS
          </span>
          <span className="text-xs font-mono font-bold">SOLANA / PUMP.FUN PAIR</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 font-mono text-center">
          <div className="bg-black text-white p-3 rounded-xl border border-black">
            <p className="text-[10px] text-slate-400">PRICE</p>
            <p className="text-sm font-black text-[#00D06C] mt-0.5">$0.042185</p>
          </div>
          <div className="bg-black text-white p-3 rounded-xl border border-black">
            <p className="text-[10px] text-slate-400">MARKET CAP</p>
            <p className="text-sm font-black text-[#FFE600] mt-0.5">$21K</p>
          </div>
          <div className="bg-black text-white p-3 rounded-xl border border-black">
            <p className="text-[10px] text-slate-400">PUMP PROGRESS</p>
            <p className="text-sm font-black text-[#14F195] mt-0.5">93.2%</p>
          </div>
          <div className="bg-black text-white p-3 rounded-xl border border-black">
            <p className="text-[10px] text-slate-400">24H CHANGE</p>
            <p className="text-sm font-black text-[#00D06C] mt-0.5">+34.64%</p>
          </div>
          <div className="bg-black text-white p-3 rounded-xl border border-black">
            <p className="text-[10px] text-slate-400">TRANSACTIONS</p>
            <p className="text-sm font-black text-white mt-0.5">754</p>
          </div>
          <div className="bg-black text-white p-3 rounded-xl border border-black col-span-2 sm:col-span-2 lg:col-span-1">
            <p className="text-[10px] text-slate-400">VOLUME</p>
            <p className="text-sm font-black text-[#FFE600] mt-0.5">$17K</p>
          </div>
        </div>
      </div>
    </section>
  );
}
