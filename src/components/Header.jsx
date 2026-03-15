import React, { useState, useEffect } from 'react';
import { Home, Activity } from 'lucide-react';

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Home className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">White Residence</h1>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <Activity className="w-3 h-3 text-green-400" />
            System Online • Thread Active
          </p>
        </div>
      </div>
      <div className="text-right hidden sm:block">
        <div className="text-2xl font-light text-white">
          {time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
        </div>
        <div className="text-xs text-gray-400">
          {time.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
        </div>
      </div>
    </header>
  );
}