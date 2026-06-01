import React from 'react';
import { Power, Lightbulb } from 'lucide-react';

export default function LightingDetail({ lights, onToggle, onBrightness, onToggleRoom }) {
  const zones = ['Main Floor', 'Basement', 'Outdoor'];

  return (
    <div className="space-y-16 pb-32 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {zones.map(zone => {
        const zoneLights = lights.filter(l => l.zone === zone);
        // Get all unique room names in this zone
        const rooms = [...new Set(zoneLights.map(l => l.room))];

        return (
          <div key={zone} className="space-y-8">
            {/* Zone Section Header */}
            <div className="flex items-center gap-6">
              <h3 className="text-2xl font-black uppercase tracking-[0.4em] text-white/20 whitespace-nowrap">
                {zone}
              </h3>
              <div className="h-px w-full bg-white/5"></div>
            </div>
            
            {/* Rooms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {rooms.map(room => {
                const roomLights = zoneLights.filter(l => l.room === room);
                const isAnyOn = roomLights.some(l => l.isOn);
                
                return (
                  <div key={room} className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5 space-y-6 hover:bg-white/[0.07] transition-all">
                    {/* Room Header + Master Toggle */}
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${isAnyOn ? 'bg-yellow-500/20 text-yellow-500' : 'bg-white/5 text-white/20'}`}>
                          <Lightbulb size={20} />
                        </div>
                        <span className="font-bold text-xl text-white/90">{room}</span>
                      </div>
                      <button 
                        onClick={() => onToggleRoom(room, !isAnyOn)}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          isAnyOn 
                          ? 'bg-yellow-500 text-black shadow-[0_0_20px_rgba(234,179,8,0.3)]' 
                          : 'bg-white/5 text-white/20 border border-white/5'
                        }`}
                      >
                        {isAnyOn ? 'All Off' : 'All On'}
                      </button>
                    </div>

                    {/* Individual Light Sliders */}
                    <div className="space-y-6 pt-2">
                      {roomLights.map(light => (
                        <div key={light.id} className="space-y-3">
                          <div className="flex justify-between items-center px-1">
                            <span className={`text-xs font-bold transition-colors ${light.isOn ? 'text-white/80' : 'text-white/20'}`}>
                              {light.name}
                            </span>
                            <span className={`text-[10px] font-mono font-bold ${light.isOn ? 'text-yellow-500' : 'text-white/10'}`}>
                              {light.brightness}%
                            </span>
                          </div>
                          
                          <div className="relative h-1.5 w-full flex items-center">
                            <input 
                              type="range"
                              min="0"
                              max="100"
                              className="w-full h-full bg-white/5 rounded-full appearance-none cursor-pointer accent-yellow-500 z-10"
                              value={light.brightness}
                              onChange={(e) => onBrightness(light.id, parseInt(e.target.value))}
                            />
                            {/* Visual Track Glow */}
                            <div 
                              className="absolute left-0 top-0 h-full bg-yellow-500 rounded-full opacity-30 blur-[2px] transition-all"
                              style={{ width: `${light.brightness}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}