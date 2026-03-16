import React, { useState } from 'react';
import { 
  Zap, 
  Maximize2, 
  BatteryFull, 
  BatteryMedium, 
  BatteryLow, 
  TrendingDown, 
  DollarSign, 
  ChevronRight, 
  ChevronDown,
  Activity
} from 'lucide-react';
import { ENERGY_DATA, ENERGY_CONFIG } from '../constants';

export default function EnergyCard({ liveUsage, dynamicCircuits }) { 
  const [showDetails, setShowDetails] = useState(false);

  const getBatteryIcon = (level) => {
    if (level > 80) return <BatteryFull className="text-green-500" />;
    if (level > 30) return <BatteryMedium className="text-yellow-500" />;
    return <BatteryLow className="text-red-500" />;
  };

  return (
    <div className={`bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg transition-all duration-500 ease-in-out overflow-hidden ${showDetails ? 'ring-2 ring-yellow-500/20' : ''}`}>
      
      {/* HEADER */}
      <div className="p-5 border-b border-gray-700/50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-yellow-500">
          <Zap className="w-5 h-5" />
          <span className="font-semibold text-white tracking-tight">Energy Center</span>
        </div>
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="p-1.5 hover:bg-gray-700 rounded-lg text-gray-500 hover:text-white transition-colors"
        >
          {showDetails ? <ChevronDown size={18} /> : <Maximize2 size={16} />}
        </button>
      </div>

      <div className="p-5 space-y-6">
        
        {/* HOME BATTERY SECTION */}
        <div className="bg-gray-900/40 border border-gray-700/50 rounded-xl p-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              {getBatteryIcon(ENERGY_DATA.battery.level)}
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Home Battery</span>
            </div>
            <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${
              ENERGY_DATA.battery.status === 'discharging' 
              ? 'bg-orange-500/10 text-orange-500 border-orange-500/20 animate-pulse' 
              : 'bg-green-500/10 text-green-500 border-green-500/20'
            }`}>
              {ENERGY_DATA.battery.status}
            </span>
          </div>
          
          <div className="flex justify-between items-end">
            <div className="text-4xl font-light text-white">{ENERGY_DATA.battery.level}%</div>
            <div className="text-right">
              <div className="text-[9px] text-gray-500 uppercase font-bold tracking-tighter">Current Output</div>
              <div className="text-sm font-bold text-white">{liveUsage} kW</div>
            </div>
          </div>

          <div className="h-1.5 bg-gray-800 rounded-full mt-4 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${ENERGY_DATA.battery.level > 20 ? 'bg-green-500' : 'bg-red-500'}`} 
              style={{ width: `${ENERGY_DATA.battery.level}%` }} 
            />
          </div>
        </div>

        {/* MAIN CONSUMPTION STATS */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-900/20 p-3 rounded-lg border border-gray-700/30">
            <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Total Load</div>
            <div className="text-2xl font-bold text-white">{liveUsage} kW</div>
          </div>
          <div className="bg-gray-900/20 p-3 rounded-lg border border-gray-700/30">
            <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">Cost Today</div>
            <div className="text-2xl font-bold text-green-400 flex items-center">
              <span className="text-lg mr-0.5">$</span>
              {(liveUsage * 24 * ENERGY_CONFIG.rate).toFixed(2)}
            </div>
          </div>
        </div>

        {/* DETAILED CIRCUIT LIST (BREAKER PANEL) */}
        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <div className="flex items-center gap-2">
              <Activity size={12} className="text-gray-500" />
              <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Breaker Panel</span>
            </div>
            <span className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">
              {dynamicCircuits?.length || 0} Circuits
            </span>
          </div>
          
          <div className={`space-y-2 transition-all duration-700 ease-in-out ${
            showDetails 
            ? 'max-h-[400px] overflow-y-auto pr-2 custom-scrollbar' 
            : 'max-h-[145px] overflow-hidden'
          }`}>
            {/* THIS IS THE PART THAT WAS MISSING IN YOUR SNIPPET */}
            {dynamicCircuits?.map((circuit) => (
              <div 
                key={circuit.id} 
                className="flex items-center justify-between p-2.5 bg-gray-900/30 rounded-xl border border-transparent hover:border-gray-700/50 hover:bg-gray-700/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-1 h-5 rounded-full transition-colors ${
                    circuit.usage > 0.5 
                    ? 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]' 
                    : circuit.usage > 0 
                      ? 'bg-blue-500' 
                      : 'bg-gray-700'
                  }`} />
                  <div>
                    <div className="text-[11px] font-bold text-gray-200 group-hover:text-white transition-colors">
                      {circuit.name}
                    </div>
                    <div className="text-[8px] text-gray-600 uppercase font-black tracking-tighter">
                      {circuit.category}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] font-mono font-bold text-white">
                  {Number(circuit.usage).toFixed(2)} <span className="text-gray-600 text-[9px]">kW</span>
                </div>
              </div>
            ))}
          </div>

          {!showDetails && (
            <button 
              onClick={() => setShowDetails(true)}
              className="w-full py-2.5 mt-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-yellow-500 flex items-center justify-center gap-2 group transition-all bg-gray-900/20 rounded-lg border border-transparent hover:border-yellow-500/20"
            >
              Expand View <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>

        {/* FOOTER WITH OVERLAP FIX */}
        <div className="pt-4 border-t border-gray-700/50 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-green-400 bg-green-400/5 px-2 py-1 rounded-md border border-green-400/10 whitespace-nowrap">
            <TrendingDown size={12} />
            <span className="text-[9px] font-black uppercase tracking-tight">
              {ENERGY_DATA.savings}
            </span>
          </div>
          <span className="text-[8px] text-gray-600 font-bold uppercase tracking-widest text-right flex-1 min-w-fit">
            {ENERGY_CONFIG.device}
          </span>
        </div>

      </div>
    </div>
  );
}