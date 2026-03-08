import React, { useState } from 'react';
import {
  Home,
  Lock,
  Unlock,
  Thermometer,
  Zap,
  Lightbulb,
  Moon,
  Sun,
  ShieldCheck,
  ShieldAlert,
  Video,
  Power,
  Activity,
  Wind,
  Maximize2,
  Snowflake,
  Flame,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertCircle,
  Settings2,
  Film,
  Sunset
} from 'lucide-react';

const Card = ({ children, className = "", noPadding = false }) => (
  <div className={`bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-lg ${noPadding ? '' : 'p-5'} ${className}`}>
    {children}
  </div>
);

const Toggle = ({ active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-12 h-7 rounded-full transition-colors duration-200 ease-in-out relative ${active ? 'bg-blue-500' : 'bg-gray-600'
      }`}
  >
    <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform duration-200 ${active ? 'left-6' : 'left-1'
      }`} />
  </button>
);

export default function App() {
  const [securityArmed, setSecurityArmed] = useState(true);
  const [lockStatus, setLockStatus] = useState(true); // true = locked
  const [temp, setTemp] = useState(72);
  const [hvacState, setHvacState] = useState('cooling');
  
  // States for dropdowns and tabs
  const [lightsExpanded, setLightsExpanded] = useState(true);
  const [sensorsExpanded, setSensorsExpanded] = useState(true);
  const [activeCamera, setActiveCamera] = useState('doorbell');
  const [groups, setGroups] = useState({ main: true, outdoor: true });

  const [lights, setLights] = useState({
    living: true,
    kitchen: true,
    bedroom: false,
    porch: true
  });
  
  // Scene Management
  const [activeScene, setActiveScene] = useState('none');

  // Mapping for custom light names
  const lightNames = {
    living: 'Living Room',
    kitchen: 'Kitchen Room',
    bedroom: 'Bedroom Room',
    porch: 'Porch Light'
  };

  const scenes = [
    { id: 'night', label: 'Night Mode', icon: Moon },
    { id: 'away', label: 'Away (Geofence)', icon: Power },
    { id: 'sunrise', label: 'Sunrise', icon: Sun },
    { id: 'movie', label: 'Movie Night', icon: Film },
    { id: 'sunset', label: 'Sunset', icon: Sunset },
  ];

  const handleScene = (sceneId) => {
    // If clicking the active scene, toggle it off and revert to defaults
    if (activeScene === sceneId) {
      setActiveScene('none');
      setLights({ living: true, kitchen: true, bedroom: false, porch: false });
      setTemp(72);
      setGroups({ main: true, outdoor: false });
      return;
    }

    setActiveScene(sceneId);

    // Apply specific logic for each scene
    switch (sceneId) {
      case 'night':
        setLockStatus(true);
        setSecurityArmed(true);
        setLights({ living: false, kitchen: false, bedroom: false, porch: true });
        setTemp(68); 
        setGroups({ main: false, outdoor: true });
        break;
      case 'away':
        setLockStatus(true);
        setSecurityArmed(true);
        setLights({ living: false, kitchen: false, bedroom: false, porch: false });
        setTemp(78); // Eco mode for AC
        setGroups({ main: false, outdoor: false });
        break;
      case 'sunrise':
        setLockStatus(false);
        setSecurityArmed(false);
        setLights({ living: true, kitchen: true, bedroom: false, porch: false });
        setTemp(72);
        setGroups({ main: true, outdoor: false });
        break;
      case 'movie':
        setLockStatus(true);
        setSecurityArmed(true);
        setLights({ living: false, kitchen: false, bedroom: false, porch: true });
        setTemp(70); // Comfortable for viewing
        setGroups({ main: false, outdoor: true });
        break;
      case 'sunset':
        setLockStatus(true);
        setSecurityArmed(true);
        setLights({ living: true, kitchen: true, bedroom: false, porch: true });
        setTemp(72);
        setGroups({ main: true, outdoor: true });
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-blue-500/30 pb-10">

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">White Residence</h1>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <Activity className="w-3 h-3 text-green-400" />
              System Online • Thread Network Active
            </p>
          </div>
        </div>
        <div className="text-right hidden sm:block">
          <div className="text-2xl font-light">5:39 PM</div>
          <div className="text-xs text-gray-400">Saturday, Mar 7</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="space-y-4">
            <h2 className="text-sm uppercase tracking-wider text-gray-400 font-semibold mb-2">Global Scenes</h2>
            
            {/* Iterating through our new scenes array */}
            {scenes.map(scene => (
              <button
                key={scene.id}
                onClick={() => handleScene(scene.id)}
                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${activeScene === scene.id
                    ? 'bg-indigo-600 text-white shadow-indigo-500/20 shadow-lg'
                    : 'bg-gray-700/50 hover:bg-gray-700 text-gray-300'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <scene.icon className="w-5 h-5" />
                  <span className="font-medium">{scene.label}</span>
                </div>
                <div className={`w-2 h-2 rounded-full ${activeScene === scene.id ? 'bg-white' : 'bg-gray-500'}`} />
              </button>
            ))}
            
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-yellow-500">
                <Zap className="w-5 h-5" />
                <span className="font-semibold text-white">Energy Usage</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-gray-700 px-2 py-1 rounded text-gray-300">Emporia Vue</span>
                <button className="p-1 hover:bg-gray-600 rounded text-gray-400 hover:text-white transition-colors">
                  <Maximize2 size={14} />
                </button>
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">1.2 kW</div>
            <div className="text-sm text-green-400 mb-4 flex items-center gap-1">
              <span>↓ 12% vs last month</span>
            </div>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>HVAC</span>
                  <span>45%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[45%]" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Always On</span>
                  <span>20%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 w-[20%]" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* MIDDLE COLUMN */}
        <div className="lg:col-span-6 space-y-6">
          
          <Card className="overflow-hidden relative border-gray-800 bg-gray-900 shadow-2xl" noPadding>
            
            <div className="flex gap-2 p-4 bg-gray-800/80 border-b border-gray-700/50">
              <button 
                onClick={() => setActiveCamera('doorbell')} 
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all uppercase tracking-wider ${activeCamera === 'doorbell' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
              >
                Doorbell
              </button>
              <button 
                onClick={() => setActiveCamera('floodlight')} 
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all uppercase tracking-wider ${activeCamera === 'floodlight' ? 'bg-red-500/20 text-red-500 border border-red-500/30' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
              >
                Flood Light Cam
              </button>
            </div>

            <div className="aspect-video bg-[#050505] flex items-center justify-center relative overflow-hidden group">
              <div className="absolute top-4 left-4 z-40 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-blink-fast h-3 w-3 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,1)]"></span>
                </span>
                <span className="text-[11px] font-black text-white tracking-[0.25em] uppercase">
                  Live • {activeCamera === 'doorbell' ? 'Doorbell' : 'Flood'}
                </span>
              </div>

              <div 
                className="absolute inset-0 pointer-events-none z-10 opacity-[0.12] animate-scanline-slow" 
                style={{ 
                  backgroundImage: 'linear-gradient(rgba(18,16,16,0) 50%, rgba(255,255,255,0.15) 50%)', 
                  backgroundSize: '100% 24px' 
                }}
              />
            
              <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_50%,black_120%)] z-20 pointer-events-none" />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="font-bold text-xl text-white tracking-tight">
                      {activeCamera === 'doorbell' ? 'Front Door' : 'Driveway Flood Light'}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">
                        {activeCamera === 'doorbell' ? 'Motion detected 2m ago' : 'All clear'}
                      </p>
                    </div>
                  </div>
                  
                  <button className="bg-white text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-200 transition-all active:scale-95 shadow-lg">
                    Push-2-Talk
                  </button>
                </div>
              </div>

              <Video className="w-24 h-24 text-gray-900 opacity-40" />
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card className={`transition-colors ${securityArmed ? 'border-green-500/50 bg-green-900/10' : 'border-red-500/50 bg-red-900/10'}`}>
              <div className="flex justify-between items-start mb-4">
                {securityArmed ? (
                  <ShieldCheck className="w-8 h-8 text-green-500" />
                ) : (
                  <ShieldAlert className="w-8 h-8 text-red-500" />
                )}
                <Toggle active={securityArmed} onClick={() => setSecurityArmed(!securityArmed)} />
              </div>
              <h3 className="font-semibold text-lg">{securityArmed ? 'System Armed' : 'Disarmed'}</h3>
              <p className="text-sm text-gray-400">All Sensors Active</p>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-4">
                {lockStatus ? (
                  <Lock className="w-8 h-8 text-blue-500" />
                ) : (
                  <Unlock className="w-8 h-8 text-orange-500" />
                )}
                <Toggle active={lockStatus} onClick={() => setLockStatus(!lockStatus)} />
              </div>
              <h3 className="font-semibold text-lg">{lockStatus ? 'Front Door' : 'Unlocked'}</h3>
              <p className="text-sm text-gray-400">Yale / Eve Thread</p>
            </Card>
          </div>

          <Card noPadding className="overflow-hidden">
            <button 
              onClick={() => setSensorsExpanded(!sensorsExpanded)}
              className="w-full flex justify-between items-center p-5 hover:bg-gray-700/30 transition-colors"
            >
              <div className="flex items-center gap-2 text-orange-400">
                <Activity className="w-5 h-5" />
                <h3 className="font-semibold text-white text-lg">Active Sensors</h3>
                <span className="bg-gray-700 text-xs px-2 py-0.5 rounded-full text-gray-300 ml-2">2</span>
              </div>
              {sensorsExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            
            {sensorsExpanded && (
              <div className="px-5 pb-5 pt-1 space-y-3 border-t border-gray-700/50">
                <div className="flex justify-between items-center bg-gray-700/30 p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Front Door Sensor</span>
                  </div>
                  <span className="text-xs text-gray-400">Closed</span>
                </div>
                <div className="flex justify-between items-center bg-gray-700/30 p-3 rounded-lg border border-orange-500/20">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-4 h-4 text-orange-500" />
                    <span className="text-sm text-white">Hallway Motion</span>
                  </div>
                  <span className="text-xs text-orange-500 font-medium">Active Now</span>
                </div>
              </div>
            )}
          </Card>

          <Card noPadding className="overflow-hidden">
            <button 
              onClick={() => setLightsExpanded(!lightsExpanded)}
              className="w-full flex justify-between items-center p-5 hover:bg-gray-700/30 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                <h3 className="font-semibold text-lg">Smart Lighting (Nanoleaf)</h3>
              </div>
              {lightsExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>
            
            {lightsExpanded && (
              <div className="px-5 pb-5 pt-1 border-t border-gray-700/50">
                
                <div className="mb-6">
                  <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3 mt-2">Groups</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                      <span className="text-sm">Main Floor</span>
                      <Toggle active={groups.main} onClick={() => setGroups({ ...groups, main: !groups.main })} />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                      <span className="text-sm">Outdoor</span>
                      <Toggle active={groups.outdoor} onClick={() => setGroups({ ...groups, outdoor: !groups.outdoor })} />
                    </div>
                  </div>
                </div>

                <h4 className="text-xs uppercase tracking-wider text-gray-500 font-semibold mb-3">Individual Lights</h4>
                <div className="space-y-3">
                  {Object.entries(lights).map(([room, state]) => (
                    <div key={room} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${state ? 'bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.6)]' : 'bg-gray-500 border-2 border-gray-400'}`} />
                        <span className="capitalize">{lightNames[room]}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <button className="text-gray-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                          <Settings2 className="w-4 h-4" />
                        </button>
                        <Toggle
                          active={state}
                          onClick={() => setLights({ ...lights, [room]: !state })}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="h-f flex flex-col justify-between relative overflow-hidden">
            <div className={`absolute -top-20 -right-20 w-40 h-40 blur-3xl rounded-full opacity-20 pointer-events-none ${hvacState === 'heating' ? 'bg-orange-500' : 'bg-blue-500'
              }`} />
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-gray-400" />
                  <span className="font-semibold">Climate</span>
                </div>
                <span className="text-xs text-gray-500">Thermostat</span>
              </div>
              <div className="text-center py-8">
                <div className="text-6xl font-light tracking-tighter mb-2">{temp}°</div>
                
                <div className="text-sm uppercase tracking-widest font-medium mb-6 flex items-center justify-center gap-2">
                  {hvacState === 'cooling' ? (
                    <><Snowflake className="w-4 h-4 text-blue-400 animate-pulse" /> <span className="text-gray-400">Cooling to 70°</span></>
                  ) : (
                    <><Flame className="w-4 h-4 text-orange-400 animate-pulse" /> <span className="text-gray-400">Heating</span></>
                  )}
                </div>

                <div className="flex justify-center gap-4">
                  <button onClick={() => setTemp(temp - 1)} className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-xl">-</button>
                  <button onClick={() => setTemp(temp + 1)} className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center text-xl">+</button>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm p-2 bg-gray-700/30 rounded-lg">
                <span className="text-gray-400">Inside Humidity</span>
                <span>42%</span>
              </div>
              <div className="flex items-center justify-between text-sm p-2 bg-gray-700/30 rounded-lg">
                <span className="text-gray-400">Outside Temp</span>
                <span>84°</span>
              </div>
              <div className="flex items-center justify-between text-sm p-2 bg-gray-700/30 rounded-lg">
                <span className="text-gray-400">Fan Status</span>
                <span className="flex items-center gap-1">
                  <Wind className="w-3 h-3 animate-pulse" /> Auto
                </span>
              </div>
            </div>
          </Card>

          {/* NETWORK HEALTH CARD */}
          <Card className="p-6">
            <h3 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wider">Network Health</h3>
            <div className="space-y-5">
              
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">Nest Wifi Pro</div>
                  <div className="text-xs text-green-400">Signal Great</div>
                </div>
                <div className="flex gap-1 items-end h-4">
                  <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                  <div className="w-1 h-2 bg-green-500 rounded-full"></div>
                  <div className="w-1 h-3 bg-green-500 rounded-full"></div>
                  <div className="w-1 h-4 bg-green-500 rounded-full"></div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">Nest Hub Max</div>
                  <div className="text-xs text-green-400">Signal Great</div>
                </div>
                <div className="flex gap-1 items-end h-4">
                  <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                  <div className="w-1 h-2 bg-green-500 rounded-full"></div>
                  <div className="w-1 h-3 bg-green-500 rounded-full"></div>
                  <div className="w-1 h-4 bg-green-500 rounded-full"></div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium">Guest Bedroom</div>
                  <div className="text-xs text-green-500">Signal Strong</div>
                </div>
                <div className="flex gap-1 items-end h-4">
                  <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                  <div className="w-1 h-2 bg-green-600 rounded-full"></div>
                  <div className="w-1 h-3 bg-green-600 rounded-full"></div>
                  <div className="w-1 h-4 bg-green-900 rounded-full"></div>
                </div>
              </div>

            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}