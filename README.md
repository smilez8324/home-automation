🏠 White Residence - Smart Home Dashboard v2.0
A high-fidelity, interactive React dashboard for home automation. This project has evolved from a static single-page design into a modular, professionally architected application featuring live environment simulations, multi-zone sensor management, and a detailed energy ecosystem.

🚀 Key Features
🌡️ Intelligent Climate Simulation
Physics-Based Nudging: Unlike standard dashboards, this app simulates real-world HVAC behavior. When a user sets a Target Temperature, the Room Temperature nudges by 1° every 5 seconds until the goal is reached.
HVAC Auto-Logic: Automatically switches between "Cooling" (Blue glow/Snowflake) and "Heating" (Orange glow/Flame) based on the delta between current and target temperatures.
System Vitals: Real-time monitoring of inside humidity, outside temperature, and fan status.

⚡ Emporia Vue Gen 3 Energy Center
15-Circuit Breaker Panel: A high-fidelity reproduction of the Emporia interface monitoring 15 specific circuits (Fridge, Dryer, Bedrooms, etc.).
Live Load Calculation: Energy usage is dynamic. The total load and individual breakers react instantly when lights are toggled or the HVAC system kicks on.
Home Battery Ecosystem: Dedicated monitoring for the home battery, showing real-time charge percentage, discharge status, and output wattage.
Intelligent Load Alerts: Visual "Glow" indicators trigger on individual circuits when power draw exceeds 0.5 kW.
Custom Utility Billing: Real-time cost estimation based on a specific utility rate ($0.013/kWh).

🛡️ Advanced Security & Sensors
Multi-Zone Management: 16+ sensors organized into Upstairs and Downstairs zones using a tabbed interface and a space-saving 2-column grid.
Interactive Toggles: Every window, door, and motion sensor is interactive, allowing for real-time testing of "Open" vs "Closed" states.
Active Badge Counter: A dynamic header badge automatically calculates the total number of open/active sensors across the entire residence.

🎬 Global Scene Management
One-touch scenes coordinate the entire home state simultaneously:
Night Mode: Lowers temp (68°), secures all locks, arms security, and adjusts lighting.
Away Mode: High-efficiency temp (78°), shuts down all lights/non-essentials, and fully arms security.
Sunrise/Sunset: Balanced lighting transitions and security state shifts.
Movie Night: Optimal viewing temp (70°) and theater-style lighting presets.

🏗️ Technical Architecture
The project utilizes a Modular Component Architecture to ensure logic stability and prevent code from being "stripped out" during complex updates.
Folder Structure
code
Text
src/
├── components/
│   ├── Header.jsx         # Live clock, date, and system vitals
│   ├── SensorCard.jsx     # Tabbed grid logic & interactive toggles
│   ├── CameraCard.jsx     # Video feeds with scanline & blink effects
│   ├── ThermostatCard.jsx # Climate UI and simulation display
│   └── EnergyCard.jsx     # Breaker panel and battery management
├── constants.js           # Central Database (Sensors, Scenes, Circuits)
├── App.jsx                # Central "Brain" (Logic & State Coordination)
├── index.css              # Tailwind & custom scrollbar animations
└── main.jsx               # React entry point

Tech Stack
React (Vite): Core framework.
Tailwind CSS: Glassmorphism UI effects and responsive layouts.
Lucide React: High-quality, consistent stroke iconography.
CSS Keyframes: Custom animations for camera scanlines, battery pulses, and HVAC "glow."

📈 Project Evolution
Phase 1: The Mockup: Static layout with hardcoded data and non-functional buttons.
Phase 2: Real-Time Logic: Implementation of the live clock and basic state toggles for lights and security.
Phase 3: Environmental Simulation: Introduction of "Target vs. Room" temperature logic with 5-second increment simulation.
Phase 4: Sensor Expansion: Scaled to 16+ sensors with tabbed floor navigation.
Phase 5: The Energy Center: Integration of the Emporia Vue Gen 3 system with 15 dynamic circuits and home battery monitoring.
Phase 6: Modular Refactor: Complete separation of concerns into independent component files and a central constants.js database for professional scalability.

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
Adding Sensors: Update the INITIAL_SENSORS array in src/constants.js.
Adding Lights: Update the LIGHT_NAMES object in src/constants.js.
Adjusting Electricity Rates: Modify the rate value in ENERGY_CONFIG within src/constants.js.