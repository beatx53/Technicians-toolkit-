import React, { useState } from 'react';
import { KnowledgeItem } from '../types';

interface KnowledgeHubProps {
    onAskQuestion?: (question: string) => void;
}

const vehicleBrands: KnowledgeItem[] = [
  { 
    id: 'b1', 
    title: 'Toyota', 
    subtitle: 'JDM / Global', 
    icon: 'fa-t', 
    content: 'Toyota is renowned for the Toyota Production System (TPS) and legendary reliability. Key technologies include the Hybrid Synergy Drive (HSD) found in the Prius.',
    detailedContent: '### Key Technical Systems:\n- **Hybrid Synergy Drive:** Uses a Power Split Device (Planetary Gearset) to seamlessly blend torque from the ICE and MG2 (Electric Motor). The MG1 motor acts as a starter/generator.\n- **VVT-i / VVT-iE:** Variable Valve Timing with Intelligence. Uses oil pressure (or electric motors in iE) to advance/retard cam timing for efficiency.\n- **D-4S Injection:** Combines both Port and Direct fuel injection to prevent carbon buildup on valves while maximizing power.',
    videoUrl: 'https://www.youtube.com/watch?v=9VIKqqaIVPk', 
    tags: ['Hybrid', 'VVT-i', 'Reliability', 'HSD'] 
  },
  { 
    id: 'b2', 
    title: 'Honda', 
    subtitle: 'JDM / Global', 
    icon: 'fa-h', 
    content: 'Honda engineering emphasizes high volumetric efficiency. Famous for VTEC technology and robust inline-4 engines.', 
    detailedContent: '### Key Technical Systems:\n- **VTEC (Variable Valve Timing & Lift Electronic Control):** Uses a third cam lobe that engages at high RPM via a hydraulic pin, increasing valve lift and duration for top-end power.\n- **i-MMD (Hybrid):** Unlike Toyota, Honda hybrids often use the gas engine solely as a generator (Series Hybrid mode) at low speeds, clutching in directly only at highway speeds.\n- **Earth Dreams:** A suite of engine tech including direct injection and extensive friction reduction.',
    videoUrl: 'https://www.youtube.com/watch?v=nc8TDf1-1Dk',
    tags: ['VTEC', 'Performance', 'FWD', 'K-Series'] 
  },
  { 
    id: 'b3', 
    title: 'Nissan', 
    subtitle: 'JDM / Global', 
    icon: 'fa-n', 
    content: 'Nissan pioneers in EV technology (Leaf) and Variable Compression engines (VC-Turbo).',
    detailedContent: '### Key Technical Systems:\n- **VC-Turbo:** The world\'s first production variable compression ratio engine. It uses a multi-link system to physically raise or lower the piston reach, changing compression from 8:1 (Power) to 14:1 (Efficiency) on the fly.\n- **Xtronic CVT:** Continuously Variable Transmission using steel belts and pulleys. Modern versions use a "D-Step" logic to simulate gear shifts for a natural feel.\n- **e-POWER:** A series-hybrid system where the wheels are ONLY driven by electric motors; the gas engine is purely a generator.',
    videoUrl: 'https://www.youtube.com/watch?v=L5K8bZpA_6I',
    tags: ['CVT', 'EV', 'VC-Turbo', 'GT-R'] 
  },
  { 
    id: 'b4', 
    title: 'BMW', 
    subtitle: 'European', 
    icon: 'fa-b', 
    content: 'The "Ultimate Driving Machine" focuses on 50/50 weight distribution and inline-6 engine smoothness.',
    detailedContent: '### Key Technical Systems:\n- **VANOS:** Variable Nockenwellen Steuerung. Adjusts camshaft timing (Double VANOS does intake & exhaust).\n- **Valvetronic:** Variable Valve Lift. This eliminates the need for a throttle body; the engine breathes by opening the intake valves deeper, reducing pumping losses.\n- **xDrive:** Rear-biased AWD system using a multi-plate clutch in the transfer case to send power front/rear instantly.',
    videoUrl: 'https://www.youtube.com/watch?v=YwDX25Xl-Fw',
    tags: ['RWD', 'VANOS', 'Valvetronic', 'Inline-6'] 
  },
  { 
    id: 'b5', 
    title: 'Ford', 
    subtitle: 'American', 
    icon: 'fa-f', 
    content: 'Leaders in aluminum truck bodies and small displacement turbocharging (EcoBoost).',
    detailedContent: '### Key Technical Systems:\n- **EcoBoost:** Combines Turbocharging + Direct Injection + Ti-VCT. Allows a V6 to do V8 work, or an I4 to do V6 work.\n- **PowerStroke Diesel:** High-pressure common rail diesel V8s used in Super Duty trucks.\n- **10R80 Transmission:** A 10-speed automatic co-developed with GM, featuring skip-shift capability for efficiency.',
    videoUrl: 'https://www.youtube.com/watch?v=2f83q4Oq6S0',
    tags: ['EcoBoost', 'Trucks', 'V8', 'Aluminum'] 
  },
  { 
    id: 'b6', 
    title: 'Tesla', 
    subtitle: 'EV Specialist', 
    icon: 'fa-bolt', 
    content: 'Vertically integrated EV manufacturer focusing on software-defined vehicles and heat pump efficiency.',
    detailedContent: '### Key Technical Systems:\n- **Octovalve:** A complex 8-way valve and manifold system that redistributes heat between the battery, cabin, and motors. It captures "waste heat" from the battery to warm the cabin in winter.\n- **4680 Cells:** Large format structural battery cells that act as part of the car\'s frame.\n- **FSD Computer:** Custom silicon designed specifically for neural network processing (Autopilot).',
    videoUrl: 'https://www.youtube.com/watch?v=RgfB9r-m5pQ',
    tags: ['EV', 'AI', 'Battery', 'Heat Pump'] 
  },
  { 
    id: 'b7', 
    title: 'Mercedes-Benz', 
    subtitle: 'European', 
    icon: 'fa-star', 
    content: 'Inventors of the automobile. Known for over-engineering and debuting tech that trickles down later.',
    detailedContent: '### Key Technical Systems:\n- **48V Mild Hybrid (EQ Boost):** An Integrated Starter Generator (ISG) sandwiched between engine and transmission. Eliminates belts, provides instant torque, and allows "gliding" with engine off.\n- **MBUX:** AI-driven user interface.\n- **Hot-V Turbo:** Turbos are placed *inside* the V of the engine (between cylinder heads) for shorter plumbing and faster spool up.',
    videoUrl: 'https://www.youtube.com/watch?v=1F2l6-4m5sI',
    tags: ['Luxury', 'Diesel', 'EQ Boost', 'Hot-V'] 
  },
  { 
    id: 'b8', 
    title: 'Subaru', 
    subtitle: 'JDM', 
    icon: 'fa-s', 
    content: 'Synonymous with Symmetrical AWD and Boxer engines.',
    detailedContent: '### Key Technical Systems:\n- **Boxer Engine:** Cylinders lay flat (180 degrees). This lowers the center of gravity and cancels out secondary vibrations, making it smooth.\n- **Symmetrical AWD:** The drivetrain is perfectly straight and symmetrical left-to-right, providing equal axle length and predictable handling.\n- **EyeSight:** A stereo-camera based ADAS system located inside the windshield.',
    videoUrl: 'https://www.youtube.com/watch?v=cZpM4i154aQ',
    tags: ['AWD', 'Boxer', 'Rally', 'EyeSight'] 
  },
];

const autoTheories: KnowledgeItem[] = [
  // --- ELECTRICAL ---
  { 
    id: 'th1', 
    title: "Ohm's Law & Multimeters", 
    subtitle: 'Electrical Fundamentals', 
    icon: 'fa-bolt', 
    content: 'V = I x R. The golden rule of diagnostics.',
    detailedContent: '### Deep Dive:\n1. **Voltage (V):** Electrical Pressure. Measured in parallel. A drop in voltage across a connection indicates corrosion (Resistance).\n2. **Current (I):** Electron Flow (Amps). Measured in series. High current creates heat.\n3. **Resistance (R):** Opposition. Measured with power OFF.\n\n**Diagnosis Tip:** Always perform a "Voltage Drop Test" rather than just checking resistance. A strand of wire can pass an Ohm test but fail to carry Current under load.',
    videoUrl: 'https://www.youtube.com/watch?v=oB95t620lwo',
    tags: ['Electrical', 'Physics', 'Diagnostics'] 
  },
  { 
    id: 'th2', 
    title: 'Alternator & Rectification', 
    subtitle: 'Power Generation', 
    icon: 'fa-car-battery', 
    content: 'Converts mechanical energy to DC electrical energy.',
    detailedContent: '### How it works:\n- **Rotor:** Spinning electromagnet (field coil). ECU controls field strength to adjust output.\n- **Stator:** Stationary coils where AC voltage is induced.\n- **Rectifier Bridge:** A set of 6+ Diodes that act as check valves, converting AC (Alternating) to DC (Direct) for the battery.\n- **Ripple Test:** You can measure AC voltage at the battery to test for bad diodes.',
    videoUrl: 'https://www.youtube.com/watch?v=tiKH48EMgKE',
    tags: ['Electrical', 'Charging', 'Alternator'] 
  },
  { 
    id: 'th3', 
    title: 'CAN Bus Network', 
    subtitle: 'Vehicle Communication', 
    icon: 'fa-network-wired', 
    content: 'The "internet" of the car allowing modules to talk.',
    detailedContent: '### Technical Details:\n- **CAN High (2.5V -> 3.5V)** and **CAN Low (2.5V -> 1.5V)**.\n- It is a differential signal system; the *difference* in voltage is the data (1 or 0).\n- **Termination Resistors:** Two 120Ω resistors exist at the ends of the bus. Total parallel resistance should measure **60Ω**.\n- If you measure 120Ω, the bus is broken. If you measure 0Ω, the bus is shorted.',
    videoUrl: 'https://www.youtube.com/watch?v=_S3Q3C8u6Kc',
    tags: ['Electrical', 'Data', 'ECU', 'Scope'] 
  },
  { 
    id: 'th4', 
    title: 'Starter Motor & Solenoids', 
    subtitle: 'Starting System', 
    icon: 'fa-power-off', 
    content: 'High-torque DC motor to crank the engine.',
    detailedContent: '### Components:\n- **Solenoid:** Acts as a heavy-duty relay AND a mechanical actuator. It pushes the bendix gear out while bridging the high-current contacts.\n- **Bendix/Pinion:** Has a one-way clutch so the engine doesn\'t spin the starter once it fires.\n- **Diagnosis:** If you hear a single "Click", the solenoid is engaging but contacts may be burnt. If "Rapid Clicking", low voltage/battery.',
    videoUrl: 'https://www.youtube.com/watch?v=pM9zC0g8b_c',
    tags: ['Electrical', 'Starting', 'Motor'] 
  },

  // --- ENGINE MANAGEMENT ---
  { 
    id: 'th6', 
    title: 'EFI & Fuel Trims', 
    subtitle: 'Electronic Fuel Injection', 
    icon: 'fa-microchip', 
    content: 'ECU control of Air/Fuel mixture.',
    detailedContent: '### The Feedback Loop:\n- **Closed Loop:** ECU uses O2 sensors to adjust fuel.\n- **STFT (Short Term Fuel Trim):** Immediate correction.\n- **LTFT (Long Term Fuel Trim):** Learned correction over time.\n- **Diagnosis:** Positive Trim (+15%) means the engine is adding fuel (running Lean - Vacuum leak?). Negative Trim (-15%) means removing fuel (running Rich - Leaking injector?).',
    videoUrl: 'https://www.youtube.com/watch?v=5WkDID477X8',
    tags: ['Engine', 'Fuel', 'ECU', 'Diagnostics'] 
  },
  { 
    id: 'th8', 
    title: 'Turbocharger Systems', 
    subtitle: 'Forced Induction', 
    icon: 'fa-wind', 
    content: 'Using exhaust energy to compress intake air.',
    detailedContent: '### Key Components:\n- **Turbine:** Hot side, spun by exhaust.\n- **Compressor:** Cold side, pushes air.\n- **Wastegate:** Regulates maximum boost by bypassing exhaust around the turbine. Can be internal or external.\n- **Blow-Off Valve (BOV):** Releases pressure from intake pipes when throttle closes to prevent "compressor surge" damage.\n- **Intercooler:** Cools compressed air (denser air = more power).',
    videoUrl: 'https://www.youtube.com/watch?v=lrXPX6Y859Q',
    tags: ['Performance', 'Air', 'Turbo', 'Boost'] 
  },
  { 
    id: 'th9', 
    title: '4-Stroke Internal Combustion', 
    subtitle: 'Engine Basics', 
    icon: 'fa-fire-burner', 
    content: 'Suck, Squeeze, Bang, Blow.',
    detailedContent: '1. **Intake:** Piston moves down, Intake Valve opens. Vacuum draws air/fuel in.\n2. **Compression:** Piston moves up, Valves closed. Mix is squeezed (heats up).\n3. **Power:** Spark plug fires (or diesel auto-ignites). Explosion forces piston down. This is the ONLY stroke creating energy.\n4. **Exhaust:** Piston moves up, Exhaust Valve opens. Spent gases pushed out.',
    videoUrl: 'https://www.youtube.com/watch?v=OGj8OneMjek',
    tags: ['Engine', 'Basics'] 
  },

  // --- HVAC ---
  { 
    id: 'th10', 
    title: 'Thermodynamics & A/C', 
    subtitle: 'HVAC Systems', 
    icon: 'fa-snowflake', 
    content: 'Moving heat from inside to outside.',
    detailedContent: '### The Phase Change:\n1. **Compressor:** Low Pressure Gas -> High Pressure Gas (Hot).\n2. **Condenser:** High Pres Gas -> High Pres Liquid (Releases Heat at front of car).\n3. **Expansion Valve (TXV):** High Pres Liquid -> Low Pressure Spray (Sudden pressure drop creates cold).\n4. **Evaporator:** Low Pres Spray -> Low Pres Gas (Absorbs Heat from cabin).\n\n**Diagnosis:** High side low + Low side high? Usually a bad compressor.',
    videoUrl: 'https://www.youtube.com/watch?v=LHFI_I3qAJs',
    tags: ['HVAC', 'Climate', 'Cooling'] 
  },
  { 
    id: 'th12', 
    title: 'ABS, TCS & ESP', 
    subtitle: 'Active Safety', 
    icon: 'fa-shield-halved', 
    content: 'Electronic control of braking and traction.',
    detailedContent: '### How it works:\n- **ABS:** Wheel speed sensors detect lockup. Pump pulses pressure (15x/sec) to maintain steering control.\n- **TCS (Traction Control):** Detects wheel spin on acceleration. Cuts spark/fuel or applies brake to spinning wheel.\n- **ESP (Stability Program):** Uses a Yaw Rate Sensor and Steering Angle Sensor. If the car slides (understeer/oversteer), it brakes *one specific wheel* to pivot the car back onto the intended path.',
    videoUrl: 'https://www.youtube.com/watch?v=91Wj4c9y7a4',
    tags: ['Safety', 'Brakes', 'Sensors'] 
  },
];

const KnowledgeHub: React.FC<KnowledgeHubProps> = ({ onAskQuestion }) => {
  const [activeTab, setActiveTab] = useState<'brands' | 'theories'>('brands');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const rawData = activeTab === 'brands' ? vehicleBrands : autoTheories;
  
  const filteredData = rawData.filter(item => {
    const q = searchQuery.toLowerCase();
    return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.tags.some(t => t.toLowerCase().includes(q))
    );
  });

  const handleTabChange = (tab: 'brands' | 'theories') => {
      setActiveTab(tab);
      setExpandedItem(null);
      setSearchQuery('');
  };

  const handleAskAI = (e: React.MouseEvent, item: KnowledgeItem) => {
      e.stopPropagation();
      if (onAskQuestion) {
          onAskQuestion(`Explain ${item.title} (${item.subtitle}) in detail. specifically about: ${item.content.substring(0, 50)}...`);
      }
  };

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col h-full min-h-[600px]">
      {/* Header Area */}
      <div className="bg-slate-900/50 backdrop-blur-sm">
        <div className="p-6 border-b border-slate-700/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-900 to-slate-800 flex items-center justify-center mr-4 border border-indigo-500/30 shadow-lg">
                    <i className="fa-solid fa-graduation-cap text-indigo-400 text-xl"></i>
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">Knowledge Hub</h2>
                    <p className="text-xs text-gray-400">Deep Technical Library & Video Archive</p>
                </div>
            </div>
            
            <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
                <button 
                    onClick={() => handleTabChange('brands')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'brands' ? 'bg-electric-blue text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                    <i className="fa-solid fa-car-side mr-2"></i> Brands
                </button>
                <button 
                    onClick={() => handleTabChange('theories')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'theories' ? 'bg-electric-orange text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                >
                    <i className="fa-solid fa-book-open mr-2"></i> Theories
                </button>
            </div>
        </div>

        {/* Search Bar */}
        <div className="px-6 py-3 border-b border-slate-700/50 bg-slate-900/30">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <i className="fa-solid fa-search text-gray-500 group-focus-within:text-electric-blue transition-colors"></i>
                </div>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-10 pr-10 py-2 border border-slate-600 rounded-lg leading-5 bg-slate-800 text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-slate-900 focus:border-electric-blue focus:ring-1 focus:ring-electric-blue sm:text-sm transition-all shadow-inner"
                    placeholder={`Search ${activeTab === 'brands' ? 'manufacturers (e.g. Toyota, VTEC)' : 'theories (e.g. Turbo, EFI, Ohm)...'}...`}
                />
            </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 overflow-y-auto max-h-[600px] scrollbar-thin scrollbar-thumb-slate-600">
        {filteredData.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-gray-500 animate-fade-in">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                    <i className="fa-solid fa-magnifying-glass text-2xl opacity-50"></i>
                </div>
                <h3 className="text-lg font-medium text-gray-400 mb-1">No matches found</h3>
                <p className="text-sm">Try adjusting your search terms for {activeTab}.</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredData.map((item) => (
                    <div 
                        key={item.id}
                        onClick={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
                        className={`bg-slate-800 border border-slate-700 rounded-xl p-5 cursor-pointer transition-all hover:border-slate-500 group relative overflow-hidden animate-fade-in-up ${expandedItem === item.id ? 'col-span-1 md:col-span-2 lg:col-span-3 bg-slate-800/80 ring-2 ring-indigo-500/50' : ''}`}
                    >
                        {/* Background Icon Watermark */}
                        <div className="absolute -bottom-4 -right-4 text-8xl text-slate-700/20 group-hover:text-slate-700/40 transition-colors pointer-events-none">
                            <i className={`fa-solid ${item.icon}`}></i>
                        </div>

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center">
                                    <span className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 text-white font-bold text-lg shadow-md ${activeTab === 'brands' ? 'bg-blue-600' : 'bg-orange-600'}`}>
                                        {item.title.charAt(0)}
                                    </span>
                                    <div>
                                        <h3 className="font-bold text-white text-lg group-hover:text-electric-blue transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider">{item.subtitle}</p>
                                    </div>
                                </div>
                                <div className={`w-6 h-6 rounded-full bg-slate-900 flex items-center justify-center transition-transform duration-300 ${expandedItem === item.id ? 'rotate-180' : ''}`}>
                                    <i className="fa-solid fa-chevron-down text-xs text-gray-400"></i>
                                </div>
                            </div>

                            {/* Short Description */}
                            <p className="text-gray-400 text-sm mt-2 line-clamp-2 group-hover:line-clamp-none transition-all">
                                {item.content}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mt-3">
                                {item.tags.map(tag => (
                                    <span key={tag} className="text-[10px] px-2 py-1 rounded border border-slate-700 bg-slate-900 text-gray-400">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Expanded Content */}
                            {expandedItem === item.id && (
                                <div className="mt-6 pt-4 border-t border-slate-700 animate-fade-in">
                                    <div className="prose prose-invert prose-sm max-w-none mb-6">
                                        {item.detailedContent?.split('\n').map((line, i) => (
                                            <p key={i} className="mb-2 text-gray-300">{line}</p>
                                        ))}
                                    </div>
                                    
                                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                                        {item.videoUrl && (
                                            <a 
                                                href={item.videoUrl} 
                                                target="_blank" 
                                                rel="noreferrer"
                                                onClick={(e) => e.stopPropagation()}
                                                className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold flex items-center justify-center transition-colors shadow-lg"
                                            >
                                                <i className="fa-brands fa-youtube text-xl mr-2"></i> Watch Deep Dive
                                            </a>
                                        )}
                                        
                                        <button 
                                            onClick={(e) => handleAskAI(e, item)}
                                            className="flex-1 py-3 bg-electric-blue hover:bg-blue-600 text-white rounded-lg font-bold flex items-center justify-center transition-colors shadow-lg"
                                        >
                                            <i className="fa-solid fa-robot mr-2"></i> Ask AI Assistant
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default KnowledgeHub;