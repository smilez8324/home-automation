import React from 'react';
import { Thermometer, Snowflake, Flame, Wind } from 'lucide-react';

export default function ThermostatCard({ roomTemp, targetTemp, hvacState, onIncrease, onDecrease }) {
  return (
    <div className="bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
      {/* Dynamic Background Glow */}
      <div 
        className={`absolute -top-20 -right-20 w-40 h-40 blur-3xl rounded-full transition-colors duration-1000 opacity-20 pointer-events-none 
        ${hvacState === 'heating' ? 'bg-orange-500' : hvacState === 'cooling' ? 'bg-blue-500' : 'bg-gray-500'}`} 
      />

      <div className="p-5">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-gray-400" />
            <span className="font-semibold text-white">Climate</span>
          </div>
          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Thermostat</span>
        </div>

        <div className="text-center py-4">
          {/* Main Room Temperature */}
          <div className="text-6xl font-light tracking-tighter mb-2 text-white">{roomTemp}°</div>
          
          {/* HVAC Status Text */}
          <div className="text-sm uppercase tracking-widest font-medium mb-6 flex items-center justify-center gap-2 h-5">
            {hvacState === 'cooling' && (
              <><Snowflake className="w-4 h-4 text-blue-400 animate-pulse" /> <span className="text-gray-400">Cooling to {targetTemp}°</span></>
            )}
            {hvacState === 'heating' && (
              <><Flame className="w-4 h-4 text-orange-400 animate-pulse" /> <span className="text-gray-400">Heating to {targetTemp}°</span></>
            )}
            {hvacState === 'idle' && (
              <span className="text-gray-500">System Idle</span>
            )}
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center gap-4 relative z-10">
            <button 
              onClick={onDecrease} 
              className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-xl text-white active:scale-95 transition-transform"
            >
              -
            </button>
            <button 
              onClick={onIncrease} 
              className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-xl text-white active:scale-95 transition-transform"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Detail Stats */}
      <div className="p-5 pt-0 space-y-2">
        <div className="flex items-center justify-between text-sm p-2 bg-gray-700/30 rounded-lg">
          <span className="text-gray-400">Inside Humidity</span>
          <span className="text-white">42%</span>
        </div>
        <div className="flex items-center justify-between text-sm p-2 bg-gray-700/30 rounded-lg">
          <span className="text-gray-400">Outside Temp</span>
          <span className="text-white">84°</span>
        </div>
        <div className="flex items-center justify-between text-sm p-2 bg-gray-700/30 rounded-lg">
          <span className="text-gray-400">Fan Status</span>
          <span className="flex items-center gap-1 text-white">
            <Wind className="w-3 h-3 animate-pulse" /> Auto
          </span>
        </div>
      </div>
    </div>
  );
}