import React from 'react';
import { 
  Shield, 
  ShieldAlert, 
  Activity, 
  Warehouse, 
  DoorOpen, 
  DoorClosed, 
  Square, 
  CheckSquare // Added this import
} from 'lucide-react';

const SensorIcon = ({ type, isOpen }) => {
  const color = isOpen ? 'text-orange-500' : 'text-green-500';
  
  // Motion Sensor logic
  if (type === 'motion') return <Activity className={`w-6 h-6 ${color}`} />;
  
  // Garage logic
  if (type === 'garage') return <Warehouse className={`w-6 h-6 ${color}`} />;
  
  // Door logic
  if (type === 'door') {
    return isOpen ? <DoorOpen className={`w-6 h-6 ${color}`} /> : <DoorClosed className={`w-6 h-6 ${color}`} />;
  }
  
  // Window logic: Show CheckSquare when CLOSED (Secure) and Square when OPEN (Active)
  return isOpen ? (
    <Square className={`w-6 h-6 ${color}`} />
  ) : (
    <CheckSquare className={`w-6 h-6 ${color}`} />
  );
};

export default function SecurityDetail({ sensors, onToggle }) {
  const upstairs = sensors.filter(s => s.floor === 'upstairs');
  const downstairs = sensors.filter(s => s.floor === 'downstairs');

  const SensorItem = ({ sensor }) => (
    <button 
      onClick={() => onToggle(sensor.id)}
      className={`flex items-center gap-4 p-6 rounded-[2rem] border transition-all duration-300 ${
        sensor.isOpen 
          ? 'bg-orange-500/10 border-orange-500/30 shadow-[0_0_30px_rgba(249,115,22,0.15)]' 
          : 'bg-white/5 border-white/5 hover:border-white/20'
      }`}
    >
      <div className="flex-shrink-0">
        <SensorIcon type={sensor.type} isOpen={sensor.isOpen} />
      </div>
      <div className="text-left overflow-hidden">
        <div className="font-bold text-white/90 truncate">{sensor.name}</div>
        <div className={`text-[10px] uppercase font-black tracking-widest mt-1 ${
          sensor.isOpen ? 'text-orange-500' : 'text-green-500'
        }`}>
          {sensor.isOpen ? 'Open / Active' : 'Secure'}
        </div>
      </div>
    </button>
  );

  return (
    <div className="space-y-16 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Upstairs Section */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-xl font-black text-white/20 uppercase tracking-[0.4em]">Upstairs Zone</h3>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {upstairs.map(s => <SensorItem key={s.id} sensor={s} />)}
        </div>
      </section>

      {/* Downstairs Section */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <h3 className="text-xl font-black text-white/20 uppercase tracking-[0.4em]">Downstairs Zone</h3>
          <div className="h-px flex-1 bg-white/5"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {downstairs.map(s => <SensorItem key={s.id} sensor={s} />)}
        </div>
      </section>

      {/* Logic Vitals Footer */}
      <div className="mt-12 p-8 rounded-[2.5rem] bg-white/5 border border-white/5 flex flex-wrap gap-12 justify-around">
        <div className="text-center">
          <div className="text-3xl font-light text-white">{upstairs.length + downstairs.length}</div>
          <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mt-1">Total Sensors</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-light text-orange-500">{sensors.filter(s => s.isOpen).length}</div>
          <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mt-1">Active Alerts</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-light text-green-500">
            {sensors.filter(s => !s.isOpen).length}
          </div>
          <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mt-1">Secure Points</div>
        </div>
      </div>
    </div>
  );
}