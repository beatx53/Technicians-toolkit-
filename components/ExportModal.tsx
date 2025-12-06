import React, { useState } from 'react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'app' | 'web'>('app');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md animate-fade-in p-4">
      <div className="bg-slate-900 border border-slate-600 rounded-2xl w-full max-w-2xl shadow-[0_0_50px_rgba(59,130,246,0.15)] overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold text-white">Export Toolkit</h2>
                <p className="text-gray-400 text-sm">Choose how you want to deploy or install your app.</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <i className="fa-solid fa-xmark text-2xl"></i>
            </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-700 bg-slate-900">
            <button 
                onClick={() => setActiveTab('app')}
                className={`flex-1 py-4 font-bold text-sm uppercase tracking-wider transition-colors ${activeTab === 'app' ? 'text-electric-blue border-b-2 border-electric-blue bg-slate-800' : 'text-gray-500 hover:text-gray-300 hover:bg-slate-800/50'}`}
            >
                <i className="fa-brands fa-android mr-2"></i> Android App
            </button>
            <button 
                onClick={() => setActiveTab('web')}
                className={`flex-1 py-4 font-bold text-sm uppercase tracking-wider transition-colors ${activeTab === 'web' ? 'text-electric-orange border-b-2 border-electric-orange bg-slate-800' : 'text-gray-500 hover:text-gray-300 hover:bg-slate-800/50'}`}
            >
                <i className="fa-solid fa-globe mr-2"></i> Web Website
            </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto bg-slate-900">
            {activeTab === 'app' ? (
                <div className="space-y-6 animate-fade-in">
                    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                            <i className="fa-solid fa-mobile-screen text-3xl text-green-500"></i>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Install as Native App</h3>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                This project is built as a <strong>Progressive Web App (PWA)</strong>. It can be installed directly on your Android or iOS device without needing an APK file. It runs fullscreen, works offline, and appears in your app drawer.
                            </p>
                            
                            <div className="space-y-2 bg-black/30 p-4 rounded-lg">
                                <p className="font-bold text-electric-blue mb-2">How to Install:</p>
                                <div className="flex items-center text-sm text-gray-300">
                                    <span className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center mr-3 text-xs">1</span>
                                    Open this website in <strong>Chrome</strong> (Android) or <strong>Safari</strong> (iOS).
                                </div>
                                <div className="flex items-center text-sm text-gray-300">
                                    <span className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center mr-3 text-xs">2</span>
                                    Tap the browser menu <i className="fa-solid fa-ellipsis-vertical mx-1"></i> or Share icon <i className="fa-solid fa-arrow-up-from-bracket mx-1"></i>.
                                </div>
                                <div className="flex items-center text-sm text-gray-300">
                                    <span className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center mr-3 text-xs">3</span>
                                    Select <strong>"Add to Home Screen"</strong> or <strong>"Install App"</strong>.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 opacity-75">
                         <div className="flex items-center mb-3">
                             <i className="fa-brands fa-google-play text-gray-400 text-xl mr-3"></i>
                             <h3 className="text-lg font-bold text-gray-300">Build Real APK (Advanced)</h3>
                         </div>
                         <p className="text-sm text-gray-400">
                             To generate a <code>.apk</code> file for the Play Store, you need to use a tool called <strong>Capacitor</strong> locally.
                             <br/><br/>
                             <code>npm install @capacitor/core @capacitor/cli</code><br/>
                             <code>npx cap init</code><br/>
                             <code>npx cap add android</code>
                         </p>
                    </div>
                </div>
            ) : (
                <div className="space-y-6 animate-fade-in">
                    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                         <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                            <i className="fa-solid fa-cloud-arrow-up text-electric-orange mr-3"></i>
                            Deploy to the Web
                         </h3>
                         <p className="text-gray-300 mb-6">
                            This application is built with <strong>React & Tailwind CSS</strong>. It is ready for instant deployment to free hosting providers.
                         </p>

                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-black/30 p-4 rounded-lg border border-slate-600 hover:border-white transition-colors cursor-pointer">
                                <div className="font-bold text-white mb-1"><i className="fa-solid fa-bolt mr-2 text-yellow-400"></i> Netlify</div>
                                <p className="text-xs text-gray-400">Drag and drop your project folder (if downloaded) to Netlify Drop for instant hosting.</p>
                            </div>
                            <div className="bg-black/30 p-4 rounded-lg border border-slate-600 hover:border-white transition-colors cursor-pointer">
                                <div className="font-bold text-white mb-1"><i className="fa-solid fa-triangle-exclamation mr-2 text-white"></i> Vercel</div>
                                <p className="text-xs text-gray-400">Connect your GitHub repository to Vercel for automatic deployments.</p>
                            </div>
                         </div>
                    </div>

                    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
                        <h3 className="text-lg font-bold text-white mb-3">Production Build</h3>
                        <p className="text-sm text-gray-400 mb-4">
                            If you are running this locally, run the following command to create an optimized production build before uploading:
                        </p>
                        <div className="bg-black rounded-lg p-3 font-mono text-sm text-green-400">
                            npm run build
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-700 bg-slate-800/50 flex justify-end">
            <button 
                onClick={onClose}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
            >
                Close
            </button>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;