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