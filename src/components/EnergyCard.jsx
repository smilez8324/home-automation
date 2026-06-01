import React from 'react';
import { Zap, Maximize2, TrendingDown, BatteryFull, Activity } from 'lucide-react'; // Removed ChevronRight as it's no longer used
import { ENERGY_CONFIG, ENERGY_DATA } from '../constants';

export default function EnergyCard({ energyStats, onExpand }) {
  // Fixes NaN: Ensure we have numbers even if state is briefly undefined
  const totalLoad = parseFloat(energyStats?.total || 0);
  const circuits = energyStats?.circuits || [];
  const cost = (totalLoad * 24 * ENERGY_CONFIG.rate).toFixed(2);

  return (
    <div className="bg-[#1c1c1e]/60 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-6 h-full flex flex-col group relative overflow-hidden transition-all hover:bg-[#1c1c1e]/80">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2 text-yellow-500">
          <Zap size={20} fill="currentColor" />
          <h3 className="text-xl font-bold text-white tracking-tight">Energy Center</h3>
        </div>
        {/* Keeping the circular expand button in the header */}
        <button onClick={onExpand} className="p-2 bg-white/5 rounded-full text-white/40 hover:text-white transition-all">
          <Maximize2 size={16} />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto custom-scrollbar pr-1">
        
        {/* Home Battery Section */}
        <div className="bg-white/5 border border-white/5 rounded-3xl p-4">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 text-green-400">
              <BatteryFull size={18} />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Home Battery</span>
            </div>
            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full border ${
              ENERGY_DATA.battery.status === 'discharging' 
              ? 'bg-orange-500/10 text-orange-500 border-orange-500/20 animate-pulse' 
              : 'bg-green-500/10 text-green-500 border-green-500/20'
            }`}>
              {ENERGY_DATA.battery.status}
            </span>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-4xl font-light text-white">{ENERGY_DATA.battery.level}%</span>
            <div className="text-right">
              <span className="block text-[8px] font-bold text-white/30 uppercase">Current Output</span>
              <span className="text-lg font-bold text-white">{totalLoad} kW</span>
            </div>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-green-500 shadow-[0_0_10px_#22c55e]" style={{ width: `${ENERGY_DATA.battery.level}%` }} />
          </div>
        </div>

        {/* Load & Cost Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/5 rounded-3xl p-4">
            <span className="text-[9px] font-black text-white/30 uppercase tracking-widest block mb-2">Total Load</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-white">{totalLoad}</span>
              <span className="text-sm font-bold text-white/20">kW</span>
            </div>
          </div>
          <div className="bg-white/5 border border-white/5 rounded-3xl p-4">
            <span className="text-[9px] font-black text-white/30 uppercase tracking-widest block mb-2">Cost Today</span>
            <div className="flex items-baseline gap-0.5 text-green-400">
              <span className="text-sm font-bold opacity-50">$</span>
              <span className="text-3xl font-bold">{cost}</span>
            </div>
          </div>
        </div>

        {/* Breaker Panel Summary */}
        <div className="px-2">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-white/20">
              <Activity size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">Breaker Panel</span>
            </div>
            <span className="text-[10px] font-bold text-white/20 uppercase">{circuits.length} Circuits</span>
          </div>

          <div className="space-y-3">
            {/* Show top 3 circuits to keep the summary card clean */}
            {circuits.slice(0, 3).map(circuit => (
              <div key={circuit.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`w-1 h-4 rounded-full ${circuit.usage > 0.5 ? 'bg-orange-500 shadow-[0_0_8px_orange]' : 'bg-blue-500'}`} />
                  <span className="text-xs font-bold text-white/70">{circuit.name}</span>
                </div>
                <span className="text-xs font-mono text-white/40">{circuit.usage.toFixed(2)} kW</span>
              </div>
            ))}
          </div>

          {/* THE BUTTON WAS REMOVED FROM HERE */}
        </div>
      </div>
    </div>
  );
}