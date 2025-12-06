import React, { useState, useRef, useEffect } from 'react';
import { identifyToolWithGemini, identifyToolByName } from '../services/geminiService';
import { Tool } from '../types';

// Enhanced Mock Data with Images and Video Links
const commonToolsData: Tool[] = [
  {
    id: 't1',
    name: 'OBD-II Scanner',
    category: 'Diagnostics',
    icon: 'fa-microchip',
    imageUrl: 'https://placehold.co/600x400/1e293b/3b82f6?text=OBD-II+Scanner',
    videoUrl: 'https://www.youtube.com/results?search_query=how+to+use+OBD2+scanner',
    description: 'A device used to read diagnostic trouble codes (DTCs) from a vehicle\'s computer system.',
    usageSteps: [
      'Locate the OBD-II port under the dashboard (usually driver side).',
      'Plug the scanner into the port with ignition OFF.',
      'Turn ignition to ON (engine off).',
      'Follow on-screen prompts to "Read Codes".'
    ]
  },
  {
    id: 't2',
    name: 'Torque Wrench',
    category: 'Hand Tools',
    icon: 'fa-wrench',
    imageUrl: 'https://placehold.co/600x400/1e293b/f97316?text=Torque+Wrench',
    videoUrl: 'https://www.youtube.com/results?search_query=how+to+use+torque+wrench',
    description: 'A precision tool used to apply a specific amount of torque to a fastener.',
    usageSteps: [
      'Unlock the handle lock.',
      'Rotate handle to set desired torque value on the scale.',
      'Lock the handle.',
      'Tighten fastener until you hear/feel a "click". Do not pull past the click.'
    ]
  },
  {
    id: 't3',
    name: 'Multimeter',
    category: 'Electrical',
    icon: 'fa-bolt',
    imageUrl: 'https://placehold.co/600x400/1e293b/eab308?text=Multimeter',
    videoUrl: 'https://www.youtube.com/results?search_query=how+to+use+multimeter+automotive',
    description: 'Electronic measuring instrument that combines several measurement functions in one unit (Voltage, Current, Resistance).',
    usageSteps: [
      'Plug black probe into COM port.',
      'Plug red probe into VΩmA port (for most tests).',
      'Select the dial to the desired setting (e.g., DC Voltage for batteries).',
      'Touch probes to the circuit points.'
    ]
  },
  {
    id: 't4',
    name: 'Impact Wrench',
    category: 'Power Tools',
    icon: 'fa-screwdriver',
    imageUrl: 'https://placehold.co/600x400/1e293b/ef4444?text=Impact+Wrench',
    videoUrl: 'https://www.youtube.com/results?search_query=how+to+use+impact+wrench',
    description: 'A power tool designed to deliver high torque output with minimal exertion by the user, for loosening tight nuts.',
    usageSteps: [
      'Attach the correct impact socket.',
      'Connect to air supply or battery.',
      'Set direction (Forward/Reverse).',
      'Place socket over nut and depress trigger firmly.'
    ]
  },
  {
    id: 't5',
    name: 'Feeler Gauge',
    category: 'Measurement',
    icon: 'fa-ruler',
    imageUrl: 'https://placehold.co/600x400/1e293b/10b981?text=Feeler+Gauge',
    videoUrl: 'https://www.youtube.com/results?search_query=how+to+use+feeler+gauge',
    description: 'A tool used to measure gap widths, such as spark plug gaps or valve clearances.',
    usageSteps: [
      'Select a blade of the target thickness.',
      'Insert the blade into the gap.',
      'It should slide with slight drag. If too loose or tight, adjust gap or try different blade.'
    ]
  },
  {
    id: 't6',
    name: 'Compression Tester',
    category: 'Diagnostics',
    icon: 'fa-gauge-high',
    imageUrl: 'https://placehold.co/600x400/1e293b/8b5cf6?text=Compression+Tester',
    videoUrl: 'https://www.youtube.com/results?search_query=how+to+do+compression+test',
    description: 'Used to measure the compression pressure of engine cylinders to diagnose engine health.',
    usageSteps: [
      'Remove spark plugs.',
      'Screw tester hose into spark plug hole.',
      'Crank engine for 5-10 seconds.',
      'Read gauge and compare with spec.'
    ]
  }
];

export const ToolIdentifier: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  // UI State
  const [showToolList, setShowToolList] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'favorites'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Persistence State
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Load persisted data
    const storedHistory = localStorage.getItem('tech_toolkit_history');
    if (storedHistory) setSearchHistory(JSON.parse(storedHistory));

    const storedFavs = localStorage.getItem('tech_toolkit_favorites');
    if (storedFavs) setFavorites(JSON.parse(storedFavs));

    return () => stopCamera();
  }, []);

  const addToHistory = (term: string) => {
    const newHistory = [term, ...searchHistory.filter(h => h !== term)].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem('tech_toolkit_history', JSON.stringify(newHistory));
  };

  const toggleFavorite = (toolName: string) => {
    let newFavs;
    if (favorites.includes(toolName)) {
      newFavs = favorites.filter(f => f !== toolName);
    } else {
      newFavs = [...favorites, toolName];
    }
    setFavorites(newFavs);
    localStorage.setItem('tech_toolkit_favorites', JSON.stringify(newFavs));
  };

  const startCamera = async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
      setIsCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch (err) {
      console.error("Camera access denied:", err);
      setCameraError("Unable to access camera. Please check permissions.");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setImage(dataUrl);
        setResult(null);
        stopCamera();
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdentify = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const base64Data = image.split(',')[1];
      const jsonString = await identifyToolWithGemini(base64Data);
      try {
        const parsed = JSON.parse(jsonString);
        setResult(parsed);
        addToHistory(parsed.toolName);
      } catch (e) {
        setResult({
            toolName: "Analysis Complete",
            description: jsonString,
            usageSteps: []
        });
      }
    } catch (error) {
      alert("Failed to identify tool. Please check API Key.");
    } finally {
      setLoading(false);
    }
  };

  const handleTextSearch = async (term?: string) => {
    const query = term || searchQuery;
    if (!query.trim()) return;
    
    setLoading(true);
    setImage(null);
    setResult(null);
    setSearchQuery(query);
    
    try {
        // Check local DB first for exact match
        const localMatch = commonToolsData.find(t => t.name.toLowerCase() === query.toLowerCase());
        
        if (localMatch) {
            setResult({
                ...localMatch,
                isLocal: true
            });
            addToHistory(localMatch.name);
        } else {
            // Use Gemini
            const jsonString = await identifyToolByName(query);
            try {
                const parsed = JSON.parse(jsonString);
                setResult(parsed);
                addToHistory(parsed.toolName);
            } catch (e) {
                setResult({
                    toolName: query,
                    description: jsonString,
                    usageSteps: []
                });
            }
        }
    } catch (error) {
        alert("Failed to search tool. Please check connection.");
    } finally {
        setLoading(false);
    }
  };

  const handleSelectCommonTool = (tool: Tool) => {
      setResult({
          toolName: tool.name,
          description: tool.description,
          usageSteps: tool.usageSteps,
          imageUrl: tool.imageUrl,
          videoUrl: tool.videoUrl,
          isLocal: true
      });
      setImage(null);
      setShowToolList(false);
      addToHistory(tool.name);
  };

  const displayedTools = activeTab === 'all' 
    ? commonToolsData 
    : commonToolsData.filter(t => favorites.includes(t.name));

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-6 shadow-lg min-h-[600px] flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-electric-blue/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

      <div className="flex items-center mb-6 relative z-10">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-900 to-slate-800 flex items-center justify-center mr-4 border border-blue-500/30 shadow-lg">
          <i className="fa-solid fa-wrench text-electric-blue text-xl"></i>
        </div>
        <div>
            <h2 className="text-xl font-bold text-white">Tool ID & Guide</h2>
            <p className="text-xs text-gray-400">AI-Powered Recognition & Database</p>
        </div>
      </div>

      <div className="space-y-4 flex-1 relative z-10 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700">
        {/* Camera/Upload Area */}
        {isCameraOpen ? (
            <div className="relative rounded-lg overflow-hidden bg-black aspect-video flex items-center justify-center border-2 border-electric-blue shadow-[0_0_20px_rgba(59,130,246,0.3)] animate-fade-in">
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover"></video>
                <div className="absolute bottom-4 flex items-center space-x-6 z-10">
                    <button onClick={stopCamera} className="w-12 h-12 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 flex items-center justify-center border border-slate-600 backdrop-blur"><i className="fa-solid fa-times"></i></button>
                    <button onClick={captureImage} className="w-16 h-16 rounded-full bg-white border-4 border-slate-300 flex items-center justify-center hover:scale-110 transition-transform shadow-lg"><div className="w-14 h-14 rounded-full border-2 border-black"></div></button>
                </div>
            </div>
        ) : (
            <div className="border-2 border-dashed border-slate-600 rounded-xl p-6 text-center transition-all bg-slate-900/30 hover:bg-slate-900/50 group relative">
                {image ? (
                    <div className="relative animate-fade-in">
                        <img src={image} alt="Tool" className="max-h-64 mx-auto rounded-lg shadow-2xl border border-slate-700" />
                        <button onClick={() => { setImage(null); setResult(null); }} className="absolute -top-3 -right-3 bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 shadow-md transition-colors"><i className="fa-solid fa-times"></i></button>
                    </div>
                ) : (
                    <div className="py-6">
                        <div className="w-16 h-16 mx-auto bg-slate-800 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                             <i className="fa-solid fa-camera text-3xl text-electric-blue"></i>
                        </div>
                        <p className="text-gray-300 font-medium mb-1">Capture or Upload Tool Image</p>
                        <p className="text-gray-500 text-xs mb-6">Support for wrenches, scanners, electrical tools & more</p>
                        
                        <div className="flex flex-wrap justify-center gap-3">
                            <button onClick={startCamera} className="bg-electric-blue hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-lg flex items-center hover:-translate-y-1">
                                <i className="fa-solid fa-camera mr-2"></i> Camera
                            </button>
                            <label className="cursor-pointer bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-lg font-medium transition-all border border-slate-600 flex items-center hover:-translate-y-1 shadow-lg">
                                <i className="fa-solid fa-upload mr-2"></i> Upload
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                            </label>
                        </div>
                        {cameraError && <p className="text-red-400 text-sm mt-3 bg-red-900/20 py-1 px-2 rounded inline-block">{cameraError}</p>}
                    </div>
                )}
            </div>
        )}
        <canvas ref={canvasRef} className="hidden"></canvas>

        {/* Action Button for Image */}
        {image && !result && (
            <button
            onClick={handleIdentify}
            disabled={loading}
            className="w-full bg-gradient-to-r from-electric-blue to-blue-600 hover:from-blue-500 hover:to-blue-600 text-white font-bold py-3.5 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.4)] disabled:opacity-50 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
            {loading ? <span className="flex items-center justify-center"><i className="fa-solid fa-gear fa-spin mr-2"></i> Analyzing via Gemini Vision...</span> : <span className="flex items-center justify-center"><i className="fa-solid fa-wand-magic-sparkles mr-2"></i> Identify Tool</span>}
            </button>
        )}

        {/* Text Search & History */}
        {!image && (
            <>
                <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-700"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-slate-800/80 px-2 text-gray-500 backdrop-blur">Or Search By Name</span>
                    </div>
                </div>

                <div className="flex gap-2">
                    <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleTextSearch()}
                        placeholder="Type tool name (e.g. Impact Driver)..."
                        className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:border-electric-blue focus:ring-1 focus:ring-electric-blue outline-none transition-all"
                    />
                    <button 
                        onClick={() => handleTextSearch()}
                        disabled={loading || !searchQuery.trim()}
                        className="bg-slate-700 hover:bg-electric-blue text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50 border border-slate-600 hover:border-electric-blue shadow-md"
                    >
                        {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-search"></i>}
                    </button>
                </div>
                
                {/* Search History */}
                {searchHistory.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {searchHistory.map((item, idx) => (
                            <button 
                                key={idx}
                                onClick={() => handleTextSearch(item)}
                                className="text-xs bg-slate-800 hover:bg-slate-700 text-gray-400 hover:text-white px-2 py-1 rounded-full border border-slate-700 transition-colors flex items-center"
                            >
                                <i className="fa-solid fa-clock-rotate-left mr-1.5 text-slate-500"></i> {item}
                            </button>
                        ))}
                    </div>
                )}
            </>
        )}

        {/* Results Display Card */}
        {result && (
          <div className="bg-slate-900 rounded-xl border border-slate-700 animate-fade-in-up shadow-2xl relative overflow-hidden mt-4">
            {/* Visual Header */}
            <div className="relative h-48 bg-slate-800 overflow-hidden">
                {result.imageUrl ? (
                    <img src={result.imageUrl} alt={result.toolName} className="w-full h-full object-cover opacity-80" />
                ) : image ? (
                    <img src={image} alt="Captured" className="w-full h-full object-cover opacity-80" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-800">
                        <i className="fa-solid fa-screwdriver-wrench text-6xl text-slate-700"></i>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                
                <button 
                    onClick={() => toggleFavorite(result.toolName)}
                    className={`absolute top-4 right-14 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors ${favorites.includes(result.toolName) ? 'bg-red-500/20 border-red-500 text-red-500' : 'bg-black/30 border-white/20 text-white hover:bg-white/20'}`}
                >
                    <i className={`${favorites.includes(result.toolName) ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
                </button>
                <button onClick={() => { setResult(null); setImage(null); setSearchQuery(''); }} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20">
                    <i className="fa-solid fa-times"></i>
                </button>

                <div className="absolute bottom-4 left-6">
                    <h3 className="text-2xl font-bold text-white capitalize shadow-black drop-shadow-lg">{result.toolName}</h3>
                </div>
            </div>

            <div className="p-6">
                <p className="text-gray-300 mb-6 leading-relaxed text-sm bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
                    {result.description}
                </p>
                
                {/* Action Buttons */}
                <div className="flex gap-3 mb-6">
                    <a 
                        href={result.videoUrl || `https://www.youtube.com/results?search_query=how+to+use+${result.toolName}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium text-center transition-colors flex items-center justify-center text-sm"
                    >
                        <i className="fa-brands fa-youtube mr-2"></i> Watch Tutorial
                    </a>
                </div>

                {result.usageSteps && result.usageSteps.length > 0 && (
                    <>
                    <h4 className="font-bold text-electric-blue text-sm uppercase tracking-wider mb-3 flex items-center">
                        <i className="fa-solid fa-list-check mr-2"></i> Usage Guide
                    </h4>
                    <div className="space-y-3">
                        {result.usageSteps.map((step: string, idx: number) => (
                            <div key={idx} className="flex">
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 text-electric-orange text-xs font-bold flex items-center justify-center mr-3 border border-slate-700 mt-0.5">{idx + 1}</span>
                                <p className="text-gray-400 text-sm leading-relaxed">{step}</p>
                            </div>
                        ))}
                    </div>
                    </>
                )}
            </div>
          </div>
        )}
        
        {/* Tool Library Toggle */}
        <div className="pt-2">
            <button 
                onClick={() => setShowToolList(!showToolList)}
                className="w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-gray-400 hover:text-white transition-all flex items-center justify-center text-sm font-medium"
            >
                <i className={`fa-solid ${showToolList ? 'fa-chevron-up' : 'fa-book-open'} mr-2`}></i>
                {showToolList ? 'Hide Tool Database' : 'Browse Tool Database'}
            </button>
        </div>

        {/* Tool Library Grid */}
        {showToolList && (
            <div className="mt-2 animate-fade-in bg-slate-900/50 rounded-lg p-3 border border-slate-700">
                <div className="flex space-x-2 mb-3">
                    <button 
                        onClick={() => setActiveTab('all')}
                        className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-colors ${activeTab === 'all' ? 'bg-electric-blue text-white' : 'bg-slate-800 text-gray-400 hover:bg-slate-700'}`}
                    >
                        All Tools
                    </button>
                    <button 
                        onClick={() => setActiveTab('favorites')}
                        className={`flex-1 py-1.5 rounded-md text-xs font-bold transition-colors ${activeTab === 'favorites' ? 'bg-electric-orange text-white' : 'bg-slate-800 text-gray-400 hover:bg-slate-700'}`}
                    >
                         Favorites ({favorites.length})
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-600">
                    {displayedTools.length === 0 ? (
                        <div className="col-span-2 text-center py-8 text-gray-500 text-sm">
                            No tools found in {activeTab}.
                        </div>
                    ) : (
                        displayedTools.map((tool) => (
                            <div
                                key={tool.id}
                                className="bg-slate-900 rounded-lg border border-slate-700 hover:border-electric-blue/50 overflow-hidden group relative flex flex-col"
                            >
                                <div className="h-24 overflow-hidden relative">
                                    <img src={tool.imageUrl} alt={tool.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); toggleFavorite(tool.name); }}
                                        className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center bg-black/50 backdrop-blur hover:bg-slate-700 transition-colors ${favorites.includes(tool.name) ? 'text-red-500' : 'text-white'}`}
                                    >
                                        <i className={`${favorites.includes(tool.name) ? 'fa-solid' : 'fa-regular'} fa-heart text-xs`}></i>
                                    </button>
                                </div>
                                <div onClick={() => handleSelectCommonTool(tool)} className="p-3 cursor-pointer flex-1">
                                    <div className="flex items-center mb-1">
                                        <i className={`fa-solid ${tool.icon} text-electric-blue text-xs mr-2`}></i>
                                        <div className="font-bold text-sm text-gray-200 group-hover:text-white truncate">{tool.name}</div>
                                    </div>
                                    <div className="text-xs text-gray-500">{tool.category}</div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};