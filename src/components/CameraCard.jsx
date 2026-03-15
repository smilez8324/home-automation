import React, { useState } from 'react';
import { Video } from 'lucide-react';

export default function CameraCard() {
  const [activeCamera, setActiveCamera] = useState('doorbell');

  return (
    <div className="bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg overflow-hidden relative">
      <div className="flex gap-2 p-4 bg-gray-800/80 border-b border-gray-700/50">
        <button 
          onClick={() => setActiveCamera('doorbell')} 
          className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all uppercase ${activeCamera === 'doorbell' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
        >
          Doorbell
        </button>
        <button 
          onClick={() => setActiveCamera('floodlight')} 
          className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all uppercase ${activeCamera === 'floodlight' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
        >
          Flood Light Cam
        </button>
      </div>

      <div className="aspect-video bg-[#050505] flex items-center justify-center relative overflow-hidden group">
        <div className="absolute top-4 left-4 z-40 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-blink-fast h-3 w-3 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,1)]"></span>
          </span>
          <span className="text-[11px] font-black text-white tracking-[0.25em] uppercase">
            Live • {activeCamera === 'doorbell' ? 'Doorbell' : 'Flood'}
          </span>
        </div>
        <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.12] animate-scanline-slow" style={{ backgroundImage: 'linear-gradient(rgba(18,16,16,0) 50%, rgba(255,255,255,0.15) 50%)', backgroundSize: '100% 24px' }} />
        <Video className="w-24 h-24 text-gray-900 opacity-40" />
      </div>
    </div>
  );
}