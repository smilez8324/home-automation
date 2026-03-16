import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { LIGHT_NAMES, SCENES, INITIAL_SENSORS, NETWORK_DEVICES } from './constants';

// Sub-components
import Header from './components/Header';
import SensorCard from './components/SensorCard';
import CameraCard from './components/CameraCard';
import ThermostatCard from './components/ThermostatCard';
import EnergyCard from './components/EnergyCard';

// Shared small components
const Card = ({ children, className = "" }) => (
  <div className={`bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg p-5 ${className}`}>
    {children}
  </div>
);

const Toggle = ({ active, onClick }) => (
  <button onClick={onClick} className={`w-12 h-7 rounded-full transition-colors relative ${active ? 'bg-blue-500' : 'bg-gray-600'}`}>
    <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform ${active ? 'left-6' : 'left-1'}`} />
  </button>
);

export default function App() {
  const [sensors, setSensors] = useState(INITIAL_SENSORS);
  const [securityArmed, setSecurityArmed] = useState(true);
  const [lockStatus, setLockStatus] = useState(true);
  const [targetTemp, setTargetTemp] = useState(72);
  const [roomTemp, setRoomTemp] = useState(72); // Changed to state to allow simulation
  const [hvacState, setHvacState] = useState('idle');
  const [lights, setLights] = useState({ living: true, kitchen: true, bedroom: false, porch: true });
  const [activeScene, setActiveScene] = useState('none');
  const [lightsExpanded, setLightsExpanded] = useState(true);

  // 1. Logic to determine HVAC mode (Heating/Cooling icons)
  useEffect(() => {
    if (targetTemp > roomTemp) setHvacState('heating');
    else if (targetTemp < roomTemp) setHvacState('cooling');
    else setHvacState('idle');
  }, [targetTemp, roomTemp]);

 // --- LIVE ENERGY CALCULATION ---
  const [currentCircuits, setCurrentCircuits] = useState(ENERGY_DATA.circuits);

  const calculateLiveEnergy = () => {
    let total = 0;
    
    // 1. Map through circuits and update the HVAC usage dynamically
    const updatedCircuits = ENERGY_DATA.circuits.map(circuit => {
      let currentUsage = circuit.usage;
      
      // If this is the HVAC circuit, tie it to the hvacState
      if (circuit.name === "HVAC System") {
        currentUsage = hvacState !== 'idle' ? 1.15 : 0.00;
      }
      
      // Add a tiny bit of random jitter to all active circuits for realism
      if (currentUsage > 0) {
        currentUsage += (Math.random() * 0.02) - 0.01;
      }

      total += currentUsage;
      return { ...circuit, usage: currentUsage };
    });

    // 2. Add Light load (approx 0.02kW per light) to the total
    const activeLightsCount = Object.values(lights).filter(state => state).length;
    total += (activeLightsCount * 0.02);

    return {
      total: total.toFixed(2),
      circuits: updatedCircuits
    };
  };

  const [energyStats, setEnergyStats] = useState(calculateLiveEnergy());

  useEffect(() => {
    const stats = calculateLiveEnergy();
    setEnergyStats(stats);
  }, [lights, hvacState, roomTemp]); // Updates when lights, HVAC, or temp simulation moves

  // Pass energyStats.total and energyStats.circuits to the card
  // ... (Inside the return statement)
  <EnergyCard 
    liveUsage={energyStats.total} 
    dynamicCircuits={energyStats.circuits} 
  />

  const [liveUsage, setLiveUsage] = useState(calculateLiveEnergy());

  // Update the energy usage whenever lights or HVAC changes
  useEffect(() => {
    setLiveUsage(calculateLiveEnergy());
  }, [lights, hvacState]);

  // Optional: Make the number "jiggle" every 3 seconds for realism
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveUsage(calculateLiveEnergy());
    }, 3000);
    return () => clearInterval(interval);
  }, [lights, hvacState]);

  // 2. NEW: Simulation Logic (Change room temp 1 degree every 5 seconds)
  useEffect(() => {
    if (roomTemp !== targetTemp) {
      const timer = setInterval(() => {
        setRoomTemp((prev) => {
          if (prev < targetTemp) return prev + 1;
          if (prev > targetTemp) return prev - 1;
          return prev;
        });
      }, 5000); // 5000ms = 5 seconds

      return () => clearInterval(timer);
    }
  }, [roomTemp, targetTemp]);

  const handleScene = (sceneId) => {
    if (activeScene === sceneId) {
      setActiveScene('none');
      setTargetTemp(72);
      setLights({ living: true, kitchen: true, bedroom: false, porch: false });
      setSecurityArmed(false);
      setLockStatus(false);
      return;
    }

    setActiveScene(sceneId);

    switch (sceneId) {
      case 'night':
        setTargetTemp(68);
        setLights({ living: false, kitchen: false, bedroom: false, porch: true });
        setSecurityArmed(true);
        setLockStatus(true);
        break;
      case 'away':
        setTargetTemp(78);
        setLights({ living: false, kitchen: false, bedroom: false, porch: false });
        setSecurityArmed(true);
        setLockStatus(true);
        break;
      case 'sunrise':
        setTargetTemp(72);
        setLights({ living: true, kitchen: true, bedroom: false, porch: false });
        setSecurityArmed(false);
        setLockStatus(false);
        break;
      case 'movie':
        setTargetTemp(70);
        setLights({ living: false, kitchen: false, bedroom: false, porch: true });
        setSecurityArmed(true);
        setLockStatus(true);
        break;
      case 'sunset':
        setTargetTemp(72);
        setLights({ living: true, kitchen: true, bedroom: false, porch: true });
        setSecurityArmed(true);
        setLockStatus(true);
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans pb-10">
      <Header />

      <main className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
       {/* LEFT COLUMN: SCENES & ENERGY */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider text-gray-400 font-semibold mb-2">Global Scenes</h2>
            {SCENES.map(scene => (
              <button key={scene.id} onClick={() => handleScene(scene.id)} className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${activeScene === scene.id ? 'bg-indigo-600 text-white' : 'bg-gray-700/50 hover:bg-gray-700 text-gray-300'}`}>
                <div className="flex items-center gap-3"><scene.icon className="w-5 h-5" /><span>{scene.label}</span></div>
                <div className={`w-2 h-2 rounded-full ${activeScene === scene.id ? 'bg-white' : 'bg-gray-500'}`} />
              </button>
            ))}
          </Card>

          {/* This is the new modular component replacing the old Card */}
          <EnergyCard liveUsage={liveUsage}/>
        </div>

        {/* MIDDLE COLUMN: CAMERA, SECURITY, SENSORS, LIGHTS */}
        <div className="lg:col-span-6 space-y-6">
          <CameraCard />
          
          <div className="grid grid-cols-2 gap-4">
            <Card className={securityArmed ? 'border-green-500/30 bg-green-900/10' : 'border-red-500/30 bg-red-900/10'}>
              <div className="flex justify-between items-start mb-2">
                {securityArmed ? <Icons.ShieldCheck className="w-8 h-8 text-green-500" /> : <Icons.ShieldAlert className="w-8 h-8 text-red-500" />}
                <Toggle active={securityArmed} onClick={() => setSecurityArmed(!securityArmed)} />
              </div>
              <h3 className="font-semibold">Security</h3>
            </Card>
            <Card>
              <div className="flex justify-between items-start mb-2">
                {lockStatus ? <Icons.Lock className="w-8 h-8 text-blue-500" /> : <Icons.Unlock className="w-8 h-8 text-orange-500" />}
                <Toggle active={lockStatus} onClick={() => setLockStatus(!lockStatus)} />
              </div>
              <h3 className="font-semibold">Door Lock</h3>
            </Card>
          </div>

          <SensorCard 
            sensors={sensors} 
            onToggle={(id) => setSensors(sensors.map(s => s.id === id ? {...s, isOpen: !s.isOpen} : s))} 
          />

          <Card className="overflow-hidden !p-0">
             <button onClick={() => setLightsExpanded(!lightsExpanded)} className="w-full flex justify-between items-center p-5 hover:bg-gray-700/30 transition-colors">
              <div className="flex items-center gap-2"><Icons.Lightbulb className="w-5 h-5 text-yellow-400" /><h3 className="font-semibold text-lg text-white">Smart Lighting</h3></div>
              {lightsExpanded ? <Icons.ChevronUp /> : <Icons.ChevronDown />}
            </button>
            {lightsExpanded && (
              <div className="p-5 pt-0 space-y-3">
                {Object.entries(lights).map(([room, state]) => (
                  <div key={room} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${state ? 'bg-yellow-400 shadow-[0_0_8px_gold]' : 'bg-gray-500'}`} />
                      <span className="capitalize">{LIGHT_NAMES[room]}</span>
                    </div>
                    <Toggle active={state} onClick={() => setLights({ ...lights, [room]: !state })} />
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* RIGHT COLUMN: CLIMATE & NETWORK */}
        <div className="lg:col-span-3 space-y-6">
          <ThermostatCard 
            roomTemp={roomTemp} 
            targetTemp={targetTemp} 
            hvacState={hvacState} 
            onIncrease={() => setTargetTemp(targetTemp + 1)}
            onDecrease={() => setTargetTemp(targetTemp - 1)}
          />

          <Card className="p-6">
            <h3 className="text-xs font-semibold text-gray-500 mb-4 uppercase">Network Health</h3>
            <div className="space-y-5">
              {NETWORK_DEVICES.map((device, idx) => (
                <div key={idx} className="flex justify-between items-center text-white">
                  <div>
                    <div className="font-medium text-sm">{device.name}</div>
                    <div className="text-[10px] text-green-400">Signal {device.status}</div>
                  </div>
                  <div className="flex gap-1 items-end h-3">
                    {[1, 2, 3, 4].map(bar => (
                      <div key={bar} className={`w-1 rounded-full ${bar <= device.signal ? 'bg-green-500' : 'bg-gray-700'}`} style={{ height: `${bar * 25}%` }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </main>
    </div>
  );
}