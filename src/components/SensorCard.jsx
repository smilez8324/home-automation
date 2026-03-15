import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Activity, Warehouse, DoorOpen, DoorClosed, Square as WindowIcon } from 'lucide-react';

const SensorIcon = ({ type, isOpen }) => {
  const color = isOpen ? 'text-orange-500' : 'text-green-500';
  if (type === 'motion') return <Activity className={`w-4 h-4 ${color}`} />;
  if (type === 'garage') return <Warehouse className={`w-4 h-4 ${color}`} />;
  if (type === 'door') return isOpen ? <DoorOpen className={`w-4 h-4 ${color}`} /> : <DoorClosed className={`w-4 h-4 ${color}`} />;
  return <WindowIcon className={`w-4 h-4 ${color}`} />;
};

export default function SensorCard({ sensors, onToggle }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState('upstairs');

  const activeCount = sensors.filter(s => s.isOpen).length;

  return (
    <div className="bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg overflow-hidden">
      <button 
        onClick={() => setIsExpanded(!isExpanded)} 
        className="w-full flex justify-between items-center p-5 hover:bg-gray-700/30 transition-colors"
      >
        <div className="flex items-center gap-2 text-orange-400">
          <Activity className="w-5 h-5" />
          <h3 className="font-semibold text-white text-lg">Active Sensors</h3>
          <span className="bg-orange-600 text-white text-xs px-2 py-0.5 rounded-full ml-2 font-bold animate-pulse">
            {activeCount}
          </span>
        </div>
        {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
      </button>

      {isExpanded && (
        <div className="border-t border-gray-700/50">
          <div className="flex border-b border-gray-700/50">
            {['upstairs', 'downstairs'].map(floor => (
              <button 
                key={floor}
                onClick={() => setActiveTab(floor)}
                className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${activeTab === floor ? 'text-orange-400 bg-gray-700/30 border-b-2 border-orange-500' : 'text-gray-500'}`}
              >
                {floor}
              </button>
            ))}
          </div>
          <div className="p-5 grid grid-cols-2 gap-3">
            {sensors.filter(s => s.floor === activeTab).map(sensor => (
              <button 
                key={sensor.id}
                onClick={() => onToggle(sensor.id)}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all border ${sensor.isOpen ? 'bg-orange-500/10 border-orange-500/30' : 'bg-gray-700/30 border-transparent hover:border-gray-600'}`}
              >
                <SensorIcon type={sensor.type} isOpen={sensor.isOpen} />
                <div className="text-left">
                  <div className={`text-[10px] font-bold truncate w-24 ${sensor.isOpen ? 'text-white' : 'text-gray-300'}`}>{sensor.name}</div>
                  <div className={`text-[8px] uppercase font-black tracking-tighter ${sensor.isOpen ? 'text-orange-500' : 'text-green-500'}`}>
                    {sensor.isOpen ? 'Active' : 'Closed'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}