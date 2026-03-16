import { Moon, Power, Sun, Film, Sunset } from 'lucide-react';

export const LIGHT_NAMES = {
  living: 'Living Room',
  kitchen: 'Kitchen Room',
  bedroom: 'Bedroom Room',
  porch: 'Porch Light'
};

export const SCENES = [
  { id: 'night', label: 'Night Mode', icon: Moon },
  { id: 'away', label: 'Away (Geofence)', icon: Power },
  { id: 'sunrise', label: 'Sunrise', icon: Sun },
  { id: 'movie', label: 'Movie Night', icon: Film },
  { id: 'sunset', label: 'Sunset', icon: Sunset },
];

export const INITIAL_SENSORS = [
  // UPSTAIRS
  { id: 1, name: 'Garage Door', floor: 'upstairs', type: 'garage', isOpen: false },
  { id: 2, name: 'Kitchen Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 3, name: 'Kitchen Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 4, name: 'Living Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 5, name: 'Living Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 6, name: 'Master BR Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 7, name: 'Master BR Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 8, name: 'Master Bath Win', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 9, name: '1st Bed Win', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 10, name: '2nd Bed Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 11, name: '2nd Bed Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 12, name: 'Hallway Motion', floor: 'upstairs', type: 'motion', isOpen: true },
  // DOWNSTAIRS
  { id: 13, name: 'Front Window', floor: 'downstairs', type: 'window', isOpen: false },
  { id: 14, name: 'Backdoor', floor: 'downstairs', type: 'door', isOpen: false },
  { id: 15, name: 'Backroom Win', floor: 'downstairs', type: 'window', isOpen: false },
  { id: 16, name: 'Front Door', floor: 'downstairs', type: 'door', isOpen: false },
];

export const NETWORK_DEVICES = [
  { name: "Nest Wifi Pro", status: "Great", signal: 4 },
  { name: "Nest Hub Max", status: "Great", signal: 4 },
  { name: "Guest Bedroom", status: "Strong", signal: 3 }
];

// --- UPDATED DETAILED ENERGY CENTER DATA ---
export const ENERGY_CONFIG = {
  rate: 0.013, // Your utility rate
  currency: "$",
  device: "Emporia Vue Gen 3"
};

export const ENERGY_DATA = {
  totalUsage: "1.84 kW",
  dailyCost: "$0.58", // Calculated at your low rate
  savings: "↓ 18% vs grid",
  isPeak: false,
  battery: {
    level: 84,
    status: "discharging", // discharging, charging, standby
    output: "0.8 kW",
    temp: "74°F"
  },
  // All 14 of your specific circuits categorized
  circuits: [
    { id: 1, name: "Fridge", usage: 0.15, category: "Kitchen" },
    { id: 2, name: "Microwave & Stove", usage: 0.02, category: "Kitchen" },
    { id: 3, name: "Dryer & Washer", usage: 1.20, category: "Laundry" },
    { id: 4, name: "Living Room Outlets", usage: 0.08, category: "Living" },
    { id: 5, name: "Garage", usage: 0.04, category: "Utility" },
    { id: 6, name: "Master Bedroom", usage: 0.06, category: "Bedroom" },
    { id: 7, name: "1st Bedroom", usage: 0.02, category: "Bedroom" },
    { id: 8, name: "2nd Bedroom", usage: 0.01, category: "Bedroom" },
    { id: 9, name: "Upstairs Bathroom", usage: 0.00, category: "Bathroom" },
    { id: 10, name: "Master Bathroom", usage: 0.03, category: "Bathroom" },
    { id: 11, name: "Downstairs Bathroom", usage: 0.01, category: "Bathroom" },
    { id: 12, name: "Laundry Room", usage: 0.05, category: "Laundry" },
    { id: 13, name: "Downstairs Living", usage: 0.12, category: "Living" },
    { id: 14, name: "Downstairs Backroom", usage: 0.05, category: "Living" },
    { id: 15, name: "HVAC System", usage: 0.00, category: "Climate" } 
  ]
};