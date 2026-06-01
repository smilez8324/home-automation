import React, { useState, useEffect } from 'react';
import { Wifi, Settings, Sun } from 'lucide-react';

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <header className="p-8 pb-4 flex justify-between items-start text-white">
      <div>
        <div className="flex items-center gap-3 text-sm font-medium opacity-40 mb-1">
          <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}</span>
          <span>{time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}</span>
          <span className="flex items-center gap-1"><Sun size={14} /> 68°F</span>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">{getGreeting()}, White's Residence</h1>
      </div>
      <div className="flex items-center gap-6 opacity-60">
        <Wifi size={24} className="text-cyan-400" />
        <Settings size={24} />
      </div>
    </header>
  );
}