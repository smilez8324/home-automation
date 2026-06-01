import React from 'react';
import { Activity, BatteryFull, DollarSign, TrendingDown, Zap } from 'lucide-react';
import { ENERGY_CONFIG } from '../constants';

export default function EnergyDetail({ energyStats }) {
  const circuits = energyStats?.circuits || [];
  
  return (
    <div className="space-y-12 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Top Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 border border-white/5 p-10 rounded-[2.5rem]">
          <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Total Real-time Load</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-6xl font-light text-white">{energyStats.total}</span>
            <span className="text-xl text-white/20">kW</span>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 p-10 rounded-[2.5rem]">
          <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Monthly Est. Cost</span>
          <div className="flex items-baseline gap-2 mt-2 text-green-400">
            <span className="text-2xl font-bold opacity-50">$</span>
            <span className="text-6xl font-light">{(energyStats.total * 720 * ENERGY_CONFIG.rate).toFixed(2)}</span>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 p-10 rounded-[2.5rem] flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">Battery Health</span>
              <BatteryFull className="text-green-500" size={24} />
           </div>
           <span className="text-4xl font-light text-white">98.2%</span>
        </div>
      </div>

      {/* Full Breaker Panel Grid */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-xl font-black text-white/20 uppercase tracking-[0.4em]">Breaker Panel (15 Circuits)</h3>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {circuits.map((circuit) => (
            <div key={circuit.id} className="bg-white/5 border border-white/5 p-6 rounded-[2rem] flex flex-col justify-between group hover:bg-white/[0.08] transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="font-bold text-white/90 text-lg">{circuit.name}</div>
                  <div className="text-[10px] uppercase font-black tracking-widest text-white/20">{circuit.category}</div>
                </div>
                <div className={`p-2 rounded-lg bg-white/5 ${circuit.usage > 0.5 ? 'text-orange-500' : 'text-blue-400'}`}>
                  <Zap size={16} />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/40">Load</span>
                  <span className="text-white/80 font-bold">{circuit.usage.toFixed(2)} kW</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${circuit.usage > 0.5 ? 'bg-orange-500 shadow-[0_0_10px_orange]' : 'bg-blue-500'}`}
                    style={{ width: `${Math.min((circuit.usage / 2) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}