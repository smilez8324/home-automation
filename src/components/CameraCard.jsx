import React, { useState } from 'react';
import { Video, Maximize2 } from 'lucide-react';

export default function CameraCard({ onExpand }) {
  const [activeCam, setActiveCam] = useState('Doorbell');

  return (
    <div className="bg-[#1c1c1e]/60 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] overflow-hidden flex flex-col group relative transition-all hover:bg-[#1c1c1e]/80 h-full">
      
      {/* Camera Feed Area */}
      <div className="relative flex-1 bg-black overflow-hidden">
        
        {/* UPDATED: Scanline Effect Overlay (Thicker and Fewer lines) */}
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-[0.08] animate-scanline" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(18,16,16,0) 80%, rgba(255,255,255,0.4) 80%)', 
            backgroundSize: '100% 12px' 
          }} 
        />
        
        {/* Status Badges */}
        <div className="absolute top-6 left-6 z-20 flex gap-2">
          <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Live</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5">
            <span className="text-[10px] font-bold text-white/70 uppercase tracking-widest">{activeCam}</span>
          </div>
        </div>

        {/* Expand Button */}
        <button 
          onClick={onExpand}
          className="absolute top-6 right-6 z-20 p-3 bg-black/40 backdrop-blur-md rounded-full text-white/40 hover:text-white transition-all opacity-0 group-hover:opacity-100"
        >
          <Maximize2 size={18} />
        </button>

        {/* Camera Icon Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Video size={64} className="text-white/5" />
        </div>

        {/* Camera Selector (Bottom Bar) */}
        <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent flex gap-2 justify-center z-20">
          {['Doorbell', 'Floodlight'].map(cam => (
            <button
              key={cam}
              onClick={() => setActiveCam(cam)}
              className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                activeCam === cam ? 'bg-white text-black' : 'bg-white/10 text-white/40 hover:bg-white/20'
              }`}
            >
              {cam}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}