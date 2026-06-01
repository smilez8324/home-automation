import React from 'react';
import { Maximize2, Minus, Plus, Snowflake, Flame } from 'lucide-react';

export default function ThermostatCard({ roomTemp, targetTemp, setTargetTemp, hvacState, onExpand }) {
  // --- SVG CONFIG ---
  const size = 180; // Slightly smaller to fit standard quadrant
  const center = size / 2;
  const radius = 70;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  
  // Logic: 270 degree sweep (3/4 of a circle)
  const arcLength = 0.75;
  const startAngle = 135; // Visual start at bottom-left
  const minTemp = 50;
  const maxTemp = 90;

  // Calculate percentage (0 to 1) 
  const percentage = (targetTemp - minTemp) / (maxTemp - minTemp);
  const dashArray = circumference * arcLength;
  const dashOffset = dashArray * (1 - percentage);

  // --- FIXED DOT CALCULATION ---
  // This maps the dot to the exact start and end of the stroke
  const angleInDegrees = startAngle + (percentage * (360 * arcLength));
  const angleInRadians = (angleInDegrees * Math.PI) / 180;
  const dotX = center + radius * Math.cos(angleInRadians);
  const dotY = center + radius * Math.sin(angleInRadians);

  const colorClass = hvacState === 'heating' ? 'text-orange-500' : 'text-cyan-400';

  return (
    <div className="bg-[#1c1c1e]/60 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-6 lg:p-8 h-full flex flex-col group relative transition-all hover:bg-[#1c1c1e]/80 overflow-hidden">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-semibold text-white/90">Thermostat</h3>
          <div className={`text-[10px] mt-1 uppercase tracking-widest font-bold ${colorClass}`}>
            {hvacState === 'idle' ? 'System Idle' : `${hvacState} Active`}
          </div>
        </div>
        <button 
          onClick={onExpand}
          className="p-2 bg-white/5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-all"
        >
          <Maximize2 size={16} />
        </button>
      </div>

      {/* Main Content: The Dial Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative min-h-0">
        
        {/* Status Center */}
        <div className="absolute flex flex-col items-center z-20 pointer-events-none">
          {hvacState === 'heating' ? (
            <Flame className="w-8 h-8 text-orange-500 mb-1 animate-pulse" />
          ) : (
            <Snowflake className="w-8 h-8 text-cyan-400 mb-1 animate-pulse" />
          )}
          <div className="text-6xl font-light tracking-tighter text-white leading-none">
            {targetTemp}°
          </div>
        </div>

        {/* SVG Dial */}
        <svg width={size} height={size} className="relative z-10">
          {/* Background Track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${dashArray} ${circumference}`}
            strokeLinecap="round"
            transform={`rotate(${startAngle} ${center} ${center})`}
          />
          {/* Active Progress Track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={hvacState === 'heating' ? '#f97316' : '#22d3ee'}
            strokeWidth={strokeWidth}
            strokeDasharray={`${dashArray} ${circumference}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
            transform={`rotate(${startAngle} ${center} ${center})`}
          />
          {/* Handle (The Dot) */}
          <circle
            cx={dotX}
            cy={dotY}
            r={6}
            fill="white"
            className="shadow-[0_0_10px_white] transition-all duration-700 ease-out"
          />
        </svg>

        {/* Control Buttons */}
        <div className="flex gap-8 mt-2 relative z-30">
          <button 
            onClick={() => setTargetTemp(Math.max(minTemp, targetTemp - 1))}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white/60 transition-all active:scale-90"
          >
            <Minus size={20} />
          </button>
          <button 
            onClick={() => setTargetTemp(Math.min(maxTemp, targetTemp + 1))}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full text-white/60 transition-all active:scale-90"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* Mode Selectors */}
      <div className="flex gap-2 justify-center mt-4">
        <button className="px-5 py-1.5 rounded-full bg-blue-600 text-white text-[9px] font-black tracking-[0.2em] shadow-lg shadow-blue-600/20">AUTO</button>
        <button className="px-5 py-1.5 rounded-full bg-white/5 text-white/40 border border-white/5 text-[9px] font-black tracking-[0.2em]">MODE</button>
      </div>

      {/* Footer Info */}
      <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-bold text-white/20 uppercase tracking-widest">
        <span>Current: {roomTemp}°F</span>
        <span>Outdoor: 76°F</span>
      </div>
    </div>
  );
}