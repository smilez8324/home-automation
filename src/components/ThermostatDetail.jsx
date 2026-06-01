import React from 'react';
import { Wind, Droplets, Leaf, Calendar, ShieldCheck, Thermometer } from 'lucide-react';
import ThermostatCard from './ThermostatCard'; // Reuse the dial logic

export default function ThermostatDetail({ roomTemp, targetTemp, setTargetTemp, hvacState }) {
  const stats = [
    { label: 'Humidity', value: '42%', icon: Droplets, color: 'text-blue-400' },
    { label: 'Air Quality', value: 'Excellent', icon: Leaf, color: 'text-green-400' },
    { label: 'Filter Life', value: '88%', icon: ShieldCheck, color: 'text-orange-400' },
    { label: 'Fan Speed', value: 'Auto', icon: Wind, color: 'text-purple-400' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Left: The Main Controller */}
      <div className="lg:col-span-5 h-[600px]">
        <ThermostatCard 
          roomTemp={roomTemp} 
          targetTemp={targetTemp} 
          setTargetTemp={setTargetTemp} 
          hvacState={hvacState} 
        />
      </div>

      {/* Right: Advanced Vitals & Schedule */}
      <div className="lg:col-span-7 space-y-8">
        
        {/* Vitals Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center">
              <stat.icon className={`${stat.color} mb-4`} size={32} />
              <span className="text-white/30 text-xs font-black uppercase tracking-widest">{stat.label}</span>
              <span className="text-2xl font-bold text-white/90 mt-1">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* 7-Day Schedule Preview */}
        <div className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem]">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="text-white/20" size={20} />
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-white/40">Weekly Schedule</h3>
          </div>
          <div className="flex justify-between items-end h-32">
            {[72, 70, 68, 72, 74, 70, 68].map((t, i) => (
              <div key={i} className="flex flex-col items-center gap-4 flex-1">
                <div 
                  className="w-1.5 bg-blue-500/50 rounded-full transition-all hover:bg-blue-400" 
                  style={{ height: `${(t / 80) * 100}%` }}
                />
                <span className="text-[10px] font-black text-white/20 uppercase tracking-tighter">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}