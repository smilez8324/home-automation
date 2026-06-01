import { Moon, Sun, BookOpen, Utensils, ShieldCheck, ShieldAlert, Shield, ShieldOff } from 'lucide-react';

export const SCENES = [
  { id: 'relax', label: 'RELAX', icon: Moon },
  { id: 'read', label: 'READ', icon: BookOpen },
  { id: 'dine', label: 'DINE', icon: Utensils },
  { id: 'night', label: 'NIGHT', icon: Moon },
];

export const SECURITY_MODES = [
  { id: 'disarmed', label: 'OFF', shortLabel: 'OFF', icon: ShieldOff, color: 'text-gray-400' },
  { id: 'stay', label: 'ARMED (STAY)', shortLabel: 'STAY', icon: ShieldCheck, color: 'text-green-500' },
  { id: 'away', label: 'ARMED (AWAY)', shortLabel: 'AWAY', icon: ShieldAlert, color: 'text-red-500' },
  { id: 'night', label: 'ARMED (NIGHT)', shortLabel: 'NIGHT', icon: Shield, color: 'text-blue-500' },
];

export const INITIAL_SENSORS = [
  { id: 1, name: 'Garage Door', floor: 'upstairs', type: 'garage', isOpen: false },
  { id: 2, name: 'Kitchen Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 3, name: 'Kitchen Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 4, name: 'Living Room Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 5, name: 'Living Room Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 6, name: 'Master BR Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 7, name: 'Master BR Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 8, name: 'Master Bath Win', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 9, name: '1st Bed Win', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 10, name: '2nd Bed Win 1', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 11, name: '2nd Bed Win 2', floor: 'upstairs', type: 'window', isOpen: false },
  { id: 12, name: 'Hallway Motion', floor: 'upstairs', type: 'motion', isOpen: true },
  { id: 13, name: 'Front Window', floor: 'downstairs', type: 'window', isOpen: false },
  { id: 14, name: 'Backdoor', floor: 'downstairs', type: 'door', isOpen: false },
  { id: 15, name: 'Backroom Win', floor: 'downstairs', type: 'window', isOpen: false },
  { id: 16, name: 'Front Door', floor: 'downstairs', type: 'door', isOpen: false },
];

export const INITIAL_LIGHTS = [
  // KITCHEN (4)
  { id: 1, name: 'Ceiling Main', room: 'Kitchen', zone: 'Main Floor', isOn: true, brightness: 76, lastBrightness: 76 },
  { id: 2, name: 'Island Pendants', room: 'Kitchen', zone: 'Main Floor', isOn: true, brightness: 80, lastBrightness: 80 },
  { id: 3, name: 'Under Cabinet L', room: 'Kitchen', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 80 },
  { id: 4, name: 'Under Cabinet R', room: 'Kitchen', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 80 },
  // LIVING ROOM (4)
  { id: 5, name: 'Recessed Main', room: 'Upstairs Living Room', zone: 'Main Floor', isOn: true, brightness: 25, lastBrightness: 25 },
  { id: 6, name: 'Floor Lamp', room: 'Upstairs Living Room', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 70 },
  { id: 7, name: 'Reading Nook', room: 'Upstairs Living Room', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 60 },
  { id: 8, name: 'Art Accent', room: 'Upstairs Living Room', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  // MASTER (4)
  { id: 9, name: 'Main Overhead', room: 'Master Bedroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 80 },
  { id: 10, name: 'Left Nightstand', room: 'Master Bedroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 40 },
  { id: 11, name: 'Right Nightstand', room: 'Master Bedroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 40 },
  { id: 12, name: 'Closet Light', room: 'Master Bedroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  // BEDROOM 1 (3)
  { id: 13, name: 'Overhead', room: 'Bedroom 1', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 80 },
  { id: 14, name: 'Desk Lamp', room: 'Bedroom 1', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 15, name: 'Closet', room: 'Bedroom 1', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  // BEDROOM 2 (3)
  { id: 16, name: 'Overhead', room: 'Bedroom 2', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 80 },
  { id: 17, name: 'Bed Lamp', room: 'Bedroom 2', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 50 },
  { id: 18, name: 'Closet', room: 'Bedroom 2', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  // BATHROOMS (4)
  { id: 19, name: 'Vanity Main', room: 'Upstairs Bathroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 20, name: 'Vanity Main', room: 'Master Bathroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 21, name: 'Shower Light', room: 'Master Bathroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 22, name: 'Night Light', room: 'Master Bathroom', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 10 },
  // HALLWAY & STAIRS (3)
  { id: 23, name: 'Hallway Sconces', room: 'Upstairs Hallway', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 60 },
  { id: 24, name: 'LED Strip', room: 'Upstairs Stair Well', zone: 'Main Floor', isOn: true, brightness: 40, lastBrightness: 40 },
  { id: 25, name: 'Stair Sconces', room: 'Downstairs Stair Well', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 60 },
  // GARAGE (3)
  { id: 26, name: 'Main Bays', room: 'Garage', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 27, name: 'Workbench', room: 'Garage', zone: 'Main Floor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 28, name: 'Exterior Sconces', room: 'Garage', zone: 'Main Floor', isOn: true, brightness: 100, lastBrightness: 100 },
  // BASEMENT LIVING (4)
  { id: 29, name: 'Theater Recessed', room: 'Basement Living Room', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 30 },
  { id: 30, name: 'Accent Glow', room: 'Basement Living Room', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 31, name: 'Bar Potlights', room: 'Basement Living Room', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 80 },
  { id: 32, name: 'Back Corner', room: 'Basement Living Room', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 50 },
  // BASEMENT UTILITY (4)
  { id: 33, name: 'Guest Vanity', room: 'Basement Bathroom', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 34, name: 'Storage Main', room: 'Basement Backroom', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 35, name: 'Main Fluorescent', room: 'Laundry Room', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 36, name: 'Wash Sink Light', room: 'Laundry Room', zone: 'Basement', isOn: false, brightness: 0, lastBrightness: 100 },
  // OUTDOOR (6)
  { id: 37, name: 'Porch Pendant', room: 'Front Outdoor', zone: 'Outdoor', isOn: true, brightness: 100, lastBrightness: 100 },
  { id: 38, name: 'Path Bollards', room: 'Front Outdoor', zone: 'Outdoor', isOn: true, brightness: 80, lastBrightness: 80 },
  { id: 39, name: 'Driveway Flood', room: 'Front Outdoor', zone: 'Outdoor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 40, name: 'Deck String Lights', room: 'Back Outdoor', zone: 'Outdoor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 41, name: 'Patio Flood', room: 'Back Outdoor', zone: 'Outdoor', isOn: false, brightness: 0, lastBrightness: 100 },
  { id: 42, name: 'Pool Color LED', room: 'Back Outdoor', zone: 'Outdoor', isOn: false, brightness: 0, lastBrightness: 100 },
];

export const ENERGY_CONFIG = { rate: 0.013, device: "Emporia Vue Gen 3" };

export const ENERGY_DATA = {
  battery: { level: 84, status: "standby" }, // Start default
  circuits: [
    { id: 1, name: "Fridge", usage: 0.15, category: "Kitchen" },
    { id: 2, name: "Microwave & Stove", usage: 0.02, category: "Kitchen" },
    { id: 3, name: "Dryer & Washer", usage: 0.00, category: "Laundry" },
    { id: 4, name: "Living Room Outlets", usage: 0.08, category: "Living" },
    { id: 5, name: "Garage", usage: 0.04, category: "Utility" },
    { id: 15, name: "HVAC System", usage: 0.00, category: "Climate" }
  ]
};

export const WEEKLY_SCHEDULE = [
  { day: 'Mon', set: 72, actual: 71.5 },
  { day: 'Tue', set: 70, actual: 70.2 },
  { day: 'Wed', set: 68, actual: 68.0 },
  { day: 'Thu', set: 72, actual: 71.8 },
  { day: 'Fri', set: 74, actual: 73.5 },
  { day: 'Sat', set: 70, actual: 70.5 },
  { day: 'Sun', set: 68, actual: 68.2 },
];