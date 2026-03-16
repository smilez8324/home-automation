# Smart Home Dashboard
🏠 White Residence - Smart Home Dashboard

A high-fidelity, interactive React dashboard for home automation. This project evolved from a static single-page design into a modular, state-driven application featuring live environment simulations and multi-zone sensor management.

🚀 Key Features

🕒 Live Systems
- Real-time Clock: High-precision date and time display that updates every second using React useEffect.
- System Status: Visual indicators for "Thread Network" and "System Online" status.

🌡️ Intelligent Climate Control
- Thermostat Simulation: Unlike standard dashboards, this app simulates physics. When a user sets a Target Temperature, the Room Temperature nudges by 1° every 5 seconds until the goal is reached.
- HVAC Logic: Automatically switches between "Cooling" and "Heating" modes based on the delta between current and target temperatures.
- Reactive UI: The thermostat card changes its background glow (Blue for cooling, Orange for heating) and pulses icons (Snowflake/Flame) based on active HVAC states.

🛡️ Advanced Security & Sensors
- Multi-Zone Management: 16+ sensors organized into Upstairs and Downstairs zones using a tabbed interface.
- Interactive Sensors: Every window, door, and motion sensor is interactive. Clicking a sensor toggles its state between "Closed" and "Open/Active."
- Active Counter: A dynamic badge in the sensor header automatically calculates and displays the total number of open/active sensors across the entire house.
- Contextual Icons: Uses specific iconography for Garage Doors, Windows, Entry Doors, and Motion Detectors.

🎬 Global Scene Management
One-touch "Scenes" coordinate the entire home state:
- Night Mode: Lowers temp (68°), secures all locks, arms the system, and sets porch lighting.
- Away Mode: High-efficiency temp (78°), turns off all lights, and fully arms security.
- Sunrise/Sunset: Automatically adjusts lighting groups and disarms/arms security as needed.
- Movie Night: Sets ambient temp (70°) and dims specific light zones.

🏗️ Technical Architecture
The project was refactored from a "God Component" (single 500+ line file) into a Modular Component Architecture to ensure stability and ease of updates.
Folder Structure
src/
├── components/
│   ├── Header.jsx         # Live clock and branding
│   ├── SensorCard.jsx     # Tabbed grid logic & sensor toggles
│   ├── CameraCard.jsx     # Video feed UI with scanline effects
│   └── ThermostatCard.jsx # Climate UI and detail stats
├── constants.js           # Central Database (Sensors, Scenes, Devices)
├── App.jsx                # Central Controller (The "Brain")
├── index.css              # Tailwind & custom animations
└── main.jsx               # React entry point

## Tech Stack
React (Vite): Frontend framework.
Tailwind CSS: For the "Glassmorphism" UI effect (backdrop blurs, transparency).
Lucide React: For consistent, high-quality stroke iconography.
CSS Keyframes: Custom animations for camera scanlines and recording blinks.

📈 Project Evolution
Phase 1: The Mockup: Started as a static layout with hardcoded strings and non-functional buttons.
Phase 2: The Logic: Added useState and useEffect to enable live time, light toggles, and basic temperature adjustments.
Phase 3: The Simulation: Separated "Target" vs "Room" temperature and added the 5-second interval logic to simulate real-world AC/Heater behavior.
Phase 4: The Sensor Grid: Expanded to 16 sensors and added the "Upstairs/Downstairs" tabbed navigation to maintain a clean UI.
Phase 5: Modularization: Final refactor into separate component files and a constants.js "Database." This prevents code from being "stripped out" or broken when adding new hardware or scenes.

🛠️ Installation & Setup
1. Clone the repository:
Bash code
git clone [your-repo-link]
2. Install dependencies:
Bash code
npm install lucide-react
3. Start the development server:
Bash code
npm run dev

📝 Future Documentation Notes
To add a new sensor, simply update the INITIAL_SENSORS array in src/constants.js. The UI will automatically generate the button, assign the icon, and include it in the global "Active Sensor" count without requiring any changes to the logic in App.jsx.


## Features
* Interactive Thermostat with HVAC state awareness.
* Live-look Camera Grid.
* Network Health monitor with signal strength indicators.
* Emporia Vue Gen 3 Integration: A high-fidelity reproduction of the Emporia energy monitoring interface.
* Home Battery Ecosystem: Dedicated monitoring for the home battery, including real-time charge percentage, discharge status, and output wattage.
* 14-Circuit Breaker Panel: A detailed breakdown of the entire home’s electrical load, categorized by room and function (Kitchen, Laundry, Master Bedroom, etc.).
* Intelligent Load Alerts: Visual "Glow" indicators that trigger on individual circuits when power draw exceeds 0.5 kW.
* Custom Utility Billing: Real-time cost estimation based on a specific utility rate ($0.013/kWh).
* Expandable UI: A "Summary to Detail" transition that allows the sidebar to expand into a full-height breaker panel view.