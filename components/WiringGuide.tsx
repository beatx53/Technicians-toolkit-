import React, { useState } from 'react';
import { generateCircuitGuide } from '../services/geminiService';
import { CircuitGuide } from '../types';

const PRESETS = [
    { label: 'Starter Motor', icon: 'fa-power-off' },
    { label: 'Headlights', icon: 'fa-lightbulb' },
    { label: 'Turn Indicators', icon: 'fa-left-right' },
    { label: 'Brake Lights', icon: 'fa-hand' },
    { label: 'Horn Relay', icon: 'fa-bullhorn' },
    { label: 'Fuel Pump', icon: 'fa-gas-pump' },
    { label: 'Fog Lights', icon: 'fa-cloud' },
    { label: 'Stereo Head Unit', icon: 'fa-music' }
];

const WiringGuide: React.FC = () => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [guide, setGuide] = useState<CircuitGuide | null>(null);

    const handleSearch = async (searchTerm: string = query) => {
        if (!searchTerm.trim()) return;
        
        setLoading(true);
        setGuide(null);
        setQuery(searchTerm);

        try {
            const data = await generateCircuitGuide(searchTerm);
            setGuide(data);
        } catch (error) {
            console.error("Failed to generate guide", error);
            alert("Could not generate circuit guide. Check API key.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in pb-12">
            {/* Header / Input Section */}
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-700 shadow-[0_0_50px_rgba(0,0,0,0.5)] p-8">
                {/* Blueprint Grid Background */}
                <div 
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                        backgroundImage: `linear-gradient(to right, #3b82f6 1px, transparent 1px), linear-gradient(to bottom, #3b82f6 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}
                ></div>

                <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-widest flex items-center justify-center">
                        <i className="fa-solid fa-diagram-project text-electric-blue mr-4"></i>
                        Circuit Architect
                    </h2>
                    <p className="text-gray-400 mb-8">AI-Powered Wiring Diagrams & Schematics</p>

                    <div className="relative">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            placeholder="Describe a circuit (e.g., 'Dual Fan Relay Setup' or 'Trailer Lights')..."
                            className="w-full bg-slate-800/80 backdrop-blur border border-slate-600 rounded-xl py-4 pl-6 pr-14 text-white placeholder-gray-500 focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue shadow-lg transition-all"
                        />
                        <button
                            onClick={() => handleSearch()}
                            disabled={loading || !query.trim()}
                            className="absolute right-2 top-2 bottom-2 aspect-square bg-electric-blue hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center justify-center disabled:opacity-50"
                        >
                            {loading ? <i className="fa-solid fa-gear fa-spin"></i> : <i className="fa-solid fa-bolt"></i>}
                        </button>
                    </div>

                    {/* Presets */}
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {PRESETS.map((preset) => (
                            <button
                                key={preset.label}
                                onClick={() => handleSearch(preset.label)}
                                className="px-3 py-2 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-electric-blue rounded-lg text-xs font-bold text-gray-300 hover:text-white transition-all flex items-center shadow-md backdrop-blur-sm"
                            >
                                <i className={`fa-solid ${preset.icon} mr-2 text-electric-orange`}></i>
                                {preset.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results Section */}
            {guide && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in-up">
                    
                    {/* Left Col: Overview & Components */}
                    <div className="lg:col-span-4 space-y-6">
                        {/* Title Card */}
                        <div className="bg-slate-800 border-l-4 border-electric-blue rounded-r-xl p-6 shadow-lg">
                            <h3 className="text-2xl font-bold text-white mb-2">{guide.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{guide.description}</p>
                            
                            <div className="flex flex-col gap-2 mt-6">
                                <a 
                                    href={`https://www.google.com/search?tbm=isch&q=${encodeURIComponent(guide.title + " wiring diagram schematic automotive")}`} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="w-full py-3 bg-slate-700 hover:bg-white hover:text-black text-white rounded-lg font-bold flex items-center justify-center transition-colors shadow-lg border border-slate-600"
                                >
                                    <i className="fa-solid fa-image mr-2"></i> Find Real Diagram
                                </a>

                                <a 
                                    href={`https://www.youtube.com/results?search_query=how+to+wire+${query}+automotive`} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold flex items-center justify-center transition-colors shadow-lg group"
                                >
                                    <i className="fa-brands fa-youtube text-xl mr-2"></i> Watch Tutorial
                                </a>
                            </div>
                        </div>

                        {/* Components List */}
                        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-lg">
                            <h4 className="font-bold text-electric-orange uppercase text-xs tracking-wider mb-4 flex items-center">
                                <i className="fa-solid fa-list-check mr-2"></i> Required Components
                            </h4>
                            <ul className="space-y-2">
                                {guide.components.map((comp, idx) => (
                                    <li key={idx} className="flex items-center text-sm text-gray-300 bg-slate-800/50 p-2 rounded border border-slate-700/50">
                                        <i className="fa-solid fa-microchip text-blue-500 mr-3 text-xs"></i>
                                        {comp}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Col: Diagram & Steps */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* Schematic Board Visualizer */}
                        <div className="bg-[#1e293b] border border-slate-600 rounded-xl p-1 shadow-2xl relative overflow-hidden">
                             <div className="bg-[#0f172a] rounded-lg p-6 min-h-[300px] relative">
                                {/* Grid Background */}
                                <div className="absolute inset-0 opacity-20 pointer-events-none" 
                                     style={{backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px'}}>
                                </div>
                                
                                <div className="absolute top-0 right-0 bg-slate-800 px-4 py-1 rounded-bl-xl text-xs font-mono text-electric-blue border-l border-b border-slate-700 z-10">
                                    SCHEMATIC_VIEW_AI
                                </div>

                                <h4 className="font-bold text-gray-400 uppercase text-xs tracking-wider mb-8 relative z-10">
                                    <i className="fa-solid fa-project-diagram mr-2"></i> Signal Flow
                                </h4>

                                <div className="relative z-10 flex flex-wrap justify-center items-center gap-4">
                                    {guide.connections.map((conn, idx) => (
                                        <div key={idx} className="flex items-center mb-8 mx-2 animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                                            {/* Node A */}
                                            <div className="flex flex-col items-center">
                                                <div className="w-16 h-10 bg-slate-800 border-2 border-slate-600 rounded flex items-center justify-center shadow-lg relative">
                                                    <span className="text-[10px] font-bold text-white text-center leading-tight px-1">{conn.from}</span>
                                                    {/* Pin */}
                                                    <div className="absolute -right-1 w-2 h-2 bg-gray-400 rounded-full"></div>
                                                </div>
                                            </div>

                                            {/* Wire */}
                                            <div className="w-12 h-1 bg-gradient-to-r from-gray-400 to-electric-blue relative group">
                                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] text-electric-blue font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {conn.type || 'WIRE'}
                                                </div>
                                                <i className="fa-solid fa-caret-right text-electric-blue absolute -right-2 -top-1.5"></i>
                                            </div>

                                            {/* Node B */}
                                            <div className="flex flex-col items-center">
                                                <div className="w-16 h-10 bg-slate-800 border-2 border-slate-600 rounded flex items-center justify-center shadow-lg relative">
                                                    {/* Pin */}
                                                    <div className="absolute -left-1 w-2 h-2 bg-electric-blue rounded-full"></div>
                                                    <span className="text-[10px] font-bold text-white text-center leading-tight px-1">{conn.to}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                             </div>
                        </div>

                        {/* Step by Step Guide */}
                        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                            <h4 className="font-bold text-white uppercase text-xs tracking-wider mb-4">
                                Installation Procedure
                            </h4>
                            <div className="space-y-0">
                                {guide.steps.map((step, idx) => (
                                    <div key={idx} className="flex relative pb-8 last:pb-0 group">
                                        {/* Timeline Line */}
                                        {idx !== guide.steps.length - 1 && (
                                            <div className="absolute top-8 left-4 bottom-0 w-0.5 bg-slate-700 group-hover:bg-electric-blue transition-colors"></div>
                                        )}
                                        
                                        {/* Number Bubble */}
                                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-900 border-2 border-slate-600 group-hover:border-electric-blue flex items-center justify-center mr-4 z-10 text-xs font-bold text-gray-400 group-hover:text-white transition-all">
                                            {idx + 1}
                                        </div>
                                        
                                        {/* Content */}
                                        <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-700/50 flex-1 hover:border-slate-500 transition-colors shadow-sm">
                                            <p className="text-gray-200 text-sm leading-relaxed">{step}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                         {/* Tips */}
                         <div className="bg-yellow-900/20 border border-yellow-700/30 rounded-xl p-6 shadow-lg">
                            <h4 className="font-bold text-yellow-500 uppercase text-xs tracking-wider mb-4 flex items-center">
                                <i className="fa-solid fa-triangle-exclamation mr-2"></i> Safety & Tips
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {guide.tips.map((tip, idx) => (
                                    <div key={idx} className="flex items-start text-xs text-gray-300">
                                        <i className="fa-solid fa-bolt text-yellow-500 mr-2 mt-0.5"></i>
                                        {tip}
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default WiringGuide;