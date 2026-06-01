import React from 'react';
import { Maximize2 } from 'lucide-react';
import { SCENES } from '../constants';

export default function LightingCard({ lights, onBrightness, onToggleRoom, activeScene, onSceneClick, onExpand }) {
  const mainRooms = ['Upstairs Living Room', 'Kitchen'];

  return (
    <div className="bg-[#1c1c1e]/60 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-8 h-full flex flex-col group transition-all hover:bg-[#1c1c1e]/80">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-2xl font-semibold text-white/90">Lighting</h3>
          <div className="text-xs text-white/30 mt-1 uppercase tracking-widest font-bold">
            {lights.filter(l => l.isOn).length} Active
          </div>
        </div>
        <button onClick={onExpand} className="p-3 bg-white/5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"><Maximize2 size={20} /></button>
      </div>

      <div className="flex gap-3 mb-10 overflow-x-auto custom-scrollbar pb-2">
        {SCENES.map((s) => (
          <button key={s.id} onClick={() => onSceneClick(s.id)} className={`px-6 py-2 rounded-full text-[10px] font-black tracking-[0.2em] border ${activeScene === s.id ? 'bg-white text-black' : 'bg-white/5 text-white/40 border-white/5 hover:border-white/10'}`}>{s.label}</button>
        ))}
      </div>

      <div className="flex-1 space-y-10">
        {mainRooms.map((room) => {
          const roomLights = lights.filter(l => l.room === room);
          const brightness = Math.round(roomLights.reduce((acc, l) => acc + l.brightness, 0) / roomLights.length) || 0;
          const isOn = roomLights.some(l => l.isOn);

          return (
            <div key={room} className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-lg font-medium text-white/90">{room.replace('Upstairs ', '')} {brightness}%</span>
                <button onClick={() => onToggleRoom(room, !isOn)} className={`w-12 h-6 rounded-full relative transition-all ${isOn ? 'bg-blue-500' : 'bg-white/10'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${isOn ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
              <div className="relative h-3 w-full">
                <input type="range" min="0" max="100" value={brightness} onChange={(e) => roomLights.forEach(l => onBrightness(l.id, parseInt(e.target.value)))} className="absolute inset-0 w-full h-full appearance-none bg-transparent z-10 cursor-pointer" />
                <div className="absolute inset-0 bg-white/5 rounded-full" />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)]" style={{ width: `${brightness}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}