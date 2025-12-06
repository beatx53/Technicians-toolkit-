
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="animate-fade-in max-w-4xl mx-auto space-y-12 pb-12">
        {/* Header Hero */}
        <div className="text-center py-10 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-electric-blue/10 rounded-full blur-[80px]"></div>
            <h1 className="text-5xl font-black text-white mb-4 relative z-10 tracking-tight">
                About the <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-electric-orange">Project</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto relative z-10">
                A next-generation digital toolkit engineered for AETI automotive students and professionals.
            </p>
        </div>

        {/* Developer Profile Card */}
        <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                <div className="w-40 h-40 rounded-full border-4 border-slate-700 p-1 shadow-xl bg-slate-800 flex items-center justify-center">
                    <i className="fa-solid fa-user-astronaut text-6xl text-gray-400"></i>
                    {/* Placeholder for actual image: <img src="..." className="rounded-full w-full h-full object-cover" /> */}
                </div>
                
                <div className="text-center md:text-left flex-1">
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                        <h2 className="text-3xl font-bold text-white">Shenol Fonseka</h2>
                        <span className="px-3 py-1 bg-electric-blue/20 text-electric-blue text-xs font-bold rounded-full border border-electric-blue/30">LEAD DEVELOPER</span>
                    </div>
                    <p className="text-gray-300 text-lg mb-4">
                        AETI Student & Full Stack Developer
                    </p>
                    <p className="text-gray-400 leading-relaxed mb-6 max-w-lg">
                        Passionate about merging automotive engineering with cutting-edge software solutions. Created the Technician Toolkit to bridge the gap between traditional diagnostics and AI assistance.
                    </p>
                    
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <a href="tel:0741700449" className="flex items-center px-4 py-2 bg-slate-800 hover:bg-green-900/30 text-gray-300 hover:text-green-400 rounded-lg border border-slate-700 transition-all">
                            <i className="fa-solid fa-phone mr-2"></i> 0741700449
                        </a>
                        <a href="mailto:shenolfonseka0@gmail.com" className="flex items-center px-4 py-2 bg-slate-800 hover:bg-red-900/30 text-gray-300 hover:text-red-400 rounded-lg border border-slate-700 transition-all">
                            <i className="fa-solid fa-envelope mr-2"></i> shenolfonseka0@gmail.com
                        </a>
                    </div>
                </div>
            </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <i className="fa-solid fa-layer-group text-electric-orange mr-3"></i> Mission
                </h3>
                <p className="text-gray-400 leading-relaxed">
                    To provide a centralized, intelligent platform for automotive technicians to manage their workflow, diagnose complex faults using AI, and track their career progression from student to master mechanic.
                </p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                 <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                    <i className="fa-solid fa-code text-electric-blue mr-3"></i> Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                    {['React 18', 'TypeScript', 'Tailwind CSS', 'Google Gemini AI', 'Firebase Auth', 'PWA'].map(tech => (
                        <span key={tech} className="px-3 py-1 bg-slate-900 border border-slate-600 rounded text-sm text-gray-300">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>

        <div className="text-center pt-8 border-t border-slate-800">
            <p className="text-gray-500 text-sm">
                Built for the <strong className="text-gray-300">Automotive Engineering Training Institute (AETI)</strong>
            </p>
        </div>
    </div>
  );
};

export default AboutUs;
