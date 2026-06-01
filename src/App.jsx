import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { SCENES, INITIAL_SENSORS, INITIAL_LIGHTS, ENERGY_DATA, ENERGY_CONFIG } from './constants';

import Header from './components/Header';
import LightingCard from './components/LightingCard';
import ThermostatCard from './components/ThermostatCard';
import SensorCard from './components/SensorCard';
import EnergyCard from './components/EnergyCard';
import CameraCard from './components/CameraCard';
import LightingDetail from './components/LightingDetail';
import SecurityDetail from './components/SecurityDetail';
import ThermostatDetail from './components/ThermostatDetail';
import EnergyDetail from './components/EnergyDetail';

export default function App() {
  const [sensors, setSensors] = useState(INITIAL_SENSORS);
  const [lights, setLights] = useState(INITIAL_LIGHTS);
  const [securityMode, setSecurityMode] = useState('stay');
  const [targetTemp, setTargetTemp] = useState(70);
  const [roomTemp, setRoomTemp] = useState(71);
  const [hvacState, setHvacState] = useState('idle');
  const [activeScene, setActiveScene] = useState('none');
  const [expandedCard, setExpandedCard] = useState(null);
  const [batteryState, setBatteryState] = useState({ level: 84, status: 'standby' });

  // --- AUTOMATIC BATTERY LOGIC ---
  useEffect(() => {
    const updateBattery = () => {
      const hour = new Date().getHours();
      if (hour >= 8 && hour <= 18) {
        setBatteryState(prev => ({ level: Math.min(100, prev.level + 0.1), status: 'charging' }));
      } else {
        setBatteryState(prev => ({ level: Math.max(10, prev.level - 0.1), status: 'discharging' }));
      }
    };
    const interval = setInterval(updateBattery, 10000);
    return () => clearInterval(interval);
  }, []);

  // --- LIGHTING HANDLERS ---
  const setBrightness = (id, level) => setLights(prev => prev.map(l => l.id === id ? { ...l, brightness: level, isOn: level > 0, lastBrightness: level > 0 ? level : l.lastBrightness } : l));
  const toggleRoom = (room, state) => setLights(prev => prev.map(l => l.room === room ? { ...l, isOn: state, brightness: state ? (l.lastBrightness || 80) : 0, lastBrightness: !state ? l.brightness : l.lastBrightness } : l));

  // --- ENERGY MATH ---
  const calculateLiveEnergy = () => {
    let total = 0;
    const updatedCircuits = ENERGY_DATA.circuits.map(circuit => {
      let usage = circuit.usage;
      if (circuit.name === "HVAC System") usage = hvacState !== 'idle' ? 1.15 : 0.00;
      usage += (Math.random() * 0.02) - 0.01;
      total += Math.max(0, usage);
      return { ...circuit, usage: Math.max(0, usage) };
    });
    const lightLoad = lights.reduce((acc, l) => acc + (l.brightness / 100 * 0.015), 0);
    total += lightLoad;
    return { total: total.toFixed(2), circuits: updatedCircuits };
  };

  const [energyStats, setEnergyStats] = useState(calculateLiveEnergy());
  useEffect(() => { setEnergyStats(calculateLiveEnergy()); }, [lights, hvacState, roomTemp]);

  // --- CLIMATE SIMULATION ---
  useEffect(() => {
    if (targetTemp > roomTemp) setHvacState('heating');
    else if (targetTemp < roomTemp) setHvacState('cooling');
    else setHvacState('idle');
  }, [targetTemp, roomTemp]);

  useEffect(() => {
    if (roomTemp !== targetTemp) {
      const timer = setInterval(() => setRoomTemp(prev => prev < targetTemp ? prev + 1 : prev - 1), 5000);
      return () => clearInterval(timer);
    }
  }, [roomTemp, targetTemp]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans relative overflow-y-auto custom-scrollbar pb-10">
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      <Header />
      
      {/* 
          LAYOUT FIX: 
          On mobile: Grid is 1 column, height is auto.
          On desktop (lg): Grid is 2 columns, height is fixed to viewport.
      */}
      <main className="max-w-[1920px] mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 h-auto lg:h-[calc(100vh-140px)]">
        
        {/* LEFT COLUMN: LIGHTING & SECURITY */}
        <div className="flex flex-col gap-4 lg:gap-8 h-full min-h-0">
          <div className="flex-1 min-h-[450px] lg:min-h-0">
            <LightingCard lights={lights} onBrightness={setBrightness} onToggleRoom={toggleRoom} activeScene={activeScene} onSceneClick={setActiveScene} onExpand={() => setExpandedCard('lighting')} />
          </div>
          <div className="flex-1 min-h-[450px] lg:min-h-0">
            <SensorCard sensors={sensors} mode={securityMode} setMode={setSecurityMode} onExpand={() => setExpandedCard('security')} onToggleSensor={(id) => setSensors(prev => prev.map(s => s.id === id ? {...s, isOpen: !s.isOpen} : s))} />
          </div>
        </div>

        {/* RIGHT COLUMN: THERMOSTAT TOP, ENERGY/CAMERA BOTTOM */}
<div className="flex flex-col gap-4 lg:gap-8 h-full min-h-0">
  
  {/* CHANGE flex-[1.5] TO flex-1 HERE */}
  <div className="flex-1 min-h-[400px] lg:min-h-0">
    <ThermostatCard 
      roomTemp={roomTemp} 
      targetTemp={targetTemp} 
      setTargetTemp={setTargetTemp}
      hvacState={hvacState}
      onExpand={() => setExpandedCard('thermostat')}
    />
  </div>
  
  <div className="flex-1 shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-8 min-h-[350px]">
    <EnergyCard energyStats={energyStats} batteryState={batteryState} onExpand={() => setExpandedCard('energy')} />
    <CameraCard onExpand={() => setExpandedCard('camera')} />
  </div>
</div>
      </main>

      {/* EXPANDED OVERLAY */}
      {expandedCard && (
        <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-3xl p-8 lg:p-20 overflow-y-auto custom-scrollbar flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-6xl font-black capitalize tracking-tighter">{expandedCard}</h2>
            <button onClick={() => setExpandedCard(null)} className="p-6 bg-white/5 rounded-full hover:bg-white/10 transition-all active:scale-90 border border-white/5"><Icons.X size={40} /></button>
          </div>
          <div className="flex-1">
            {expandedCard === 'lighting' && <LightingDetail lights={lights} onBrightness={setBrightness} onToggleRoom={toggleRoom} />}
            {expandedCard === 'security' && <SecurityDetail sensors={sensors} onToggle={(id) => setSensors(prev => prev.map(s => s.id === id ? {...s, isOpen: !s.isOpen} : s))} />}
            {expandedCard === 'thermostat' && <ThermostatDetail roomTemp={roomTemp} targetTemp={targetTemp} setTargetTemp={setTargetTemp} hvacState={hvacState} />}
            {expandedCard === 'energy' && <EnergyDetail energyStats={energyStats} batteryState={batteryState} />}
          </div>
        </div>
      )}
    </div>
  );
}