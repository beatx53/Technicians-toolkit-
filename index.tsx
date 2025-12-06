import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Navbar from './components/Navbar';
import { ToolIdentifier } from './components/ToolIdentifier';
import FaultDiagnostics from './components/FaultDiagnostics';
import TechChat from './components/TechChat';
import CareerDashboard from './components/CareerDashboard';
import KnowledgeHub from './components/KnowledgeHub';
import MaintenanceTracker from './components/MaintenanceTracker';
import FinanceManager from './components/FinanceManager';
import BusinessHub from './components/BusinessHub';
import AboutUs from './components/AboutUs';
import WiringGuide from './components/WiringGuide';
import BuildersHub from './components/BuildersHub';
import CommunityForum from './components/CommunityForum';
import LearningCenter from './components/LearningCenter';
import AuthModal from './components/AuthModal';
import ExportModal from './components/ExportModal';
import { Page, UserProfile } from './types';
import { mockAuth } from './services/firebaseConfig';

const App = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  
  // Chat Integration State
  const [chatInitialMessage, setChatInitialMessage] = useState<string>('');

  // Check auth status on mount (mock persistence)
  useEffect(() => {
    const savedUser = localStorage.getItem('tech_toolkit_user');
    if (savedUser) {
        setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (u: UserProfile) => {
    setUser(u);
    localStorage.setItem('tech_toolkit_user', JSON.stringify(u));
    setIsAuthModalOpen(false);
  };

  const handleLogout = async () => {
    await mockAuth.signOut();
    setUser(null);
    localStorage.removeItem('tech_toolkit_user');
  };

  const handleKnowledgeQuestion = (question: string) => {
      setChatInitialMessage(question);
      // If mobile, ensure we are on the page where chat is visible (Home)
      // If desktop, the chat is on Home sidebar.
      // Simply redirect to Home to see the chat
      setCurrentPage(Page.HOME);
      
      // Scroll to chat on mobile if needed
      if (window.innerWidth < 1024) {
          setTimeout(() => {
              document.getElementById('chat-assistant')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
      }
  };

  const renderContent = () => {
    switch (currentPage) {
        case Page.HOME:
            return (
                <div className="space-y-12 animate-fade-in">
                    {/* Enhanced Hero Section */}
                    <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-700/50 shadow-[0_0_50px_rgba(0,0,0,0.5)] p-10 mb-12 group">
                        {/* Animated Background Elements */}
                        <div className="absolute inset-0 bg-tech-pattern opacity-20 group-hover:opacity-30 transition-opacity duration-1000"></div>
                        <div className="absolute -top-24 -right-24 w-96 h-96 bg-electric-blue/20 rounded-full blur-[100px] animate-pulse"></div>
                        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-electric-orange/10 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '1s'}}></div>
                        
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
                            <div className="max-w-2xl">
                                {user && (
                                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-slate-800/80 border border-slate-600 text-xs font-medium text-electric-blue mb-4 animate-fade-in-up">
                                        <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                                        System Online • Welcome Back, {user.role === 'worker' ? 'Technician' : 'Student'} {user.displayName?.split(' ')[0]}
                                    </div>
                                )}
                                <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
                                    Master Your <br/>
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue via-blue-400 to-electric-orange animate-[gradient_6s_ease_infinite] bg-[length:200%_auto]">
                                        Automotive Craft
                                    </span>
                                </h1>
                                <p className="text-lg text-gray-300 max-w-lg mb-8 leading-relaxed border-l-4 border-electric-orange pl-4">
                                    Deploy AI-powered diagnostics, instantly identify tools via computer vision, and track your career progression from Apprentice to Master Technician.
                                </p>
                                
                                {!user && (
                                    <button 
                                        onClick={() => setIsAuthModalOpen(true)}
                                        className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all transform hover:-translate-y-1"
                                    >
                                        <i className="fa-solid fa-rocket mr-2"></i> Get Started
                                    </button>
                                )}
                            </div>
                            
                            {/* Decorative 3D-ish Element */}
                            <div className="hidden md:block relative w-64 h-64">
                                <i className="fa-solid fa-gear text-9xl text-slate-800 absolute top-0 right-0 animate-[spin_10s_linear_infinite] opacity-50"></i>
                                <i className="fa-solid fa-wrench text-8xl text-electric-blue/20 absolute bottom-0 left-0 -rotate-45 transform hover:scale-110 transition-transform duration-500"></i>
                                <i className="fa-solid fa-microchip text-7xl text-electric-orange/20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce delay-700"></i>
                            </div>
                        </div>
                    </div>

                    {/* Career Dashboard (only if logged in) */}
                    {user && (
                        <div className="animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                            <CareerDashboard />
                        </div>
                    )}

                    {/* Main Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        {/* Left Column */}
                        <div className="space-y-8 flex flex-col">
                            <section id="tool-id" className="w-full">
                                <ToolIdentifier />
                            </section>
                            <section id="chat-assistant" className="lg:hidden w-full">
                                <TechChat 
                                    initialMessage={chatInitialMessage} 
                                    clearInitialMessage={() => setChatInitialMessage('')} 
                                />
                            </section>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-8 flex flex-col">
                            <section id="diagnostics" className="w-full">
                                <FaultDiagnostics />
                            </section>
                            <section id="chat-assistant-desktop" className="hidden lg:block w-full">
                                <TechChat 
                                    initialMessage={chatInitialMessage} 
                                    clearInitialMessage={() => setChatInitialMessage('')} 
                                />
                            </section>
                        </div>
                    </div>

                    {/* Knowledge Hub Section */}
                    <div className="mt-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                        <KnowledgeHub onAskQuestion={handleKnowledgeQuestion} />
                    </div>
                </div>
            );
        case Page.MAINTENANCE:
            return <MaintenanceTracker />;
        case Page.WIRING:
            return <WiringGuide />;
        case Page.BUILDERS:
            return <BuildersHub />;
        case Page.COMMUNITY:
            return <CommunityForum />;
        case Page.LEARNING:
            return <LearningCenter />;
        case Page.FINANCE:
            return <FinanceManager />;
        case Page.BUSINESS:
            return <BusinessHub />;
        case Page.ABOUT:
            return <AboutUs />;
        default:
            return (
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 bg-slate-800/50 rounded-xl border border-slate-700 animate-fade-in backdrop-blur-sm">
                    <div className="w-24 h-24 bg-slate-700 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                        <i className="fa-solid fa-person-digging text-5xl text-electric-blue animate-pulse"></i>
                    </div>
                    <h2 className="text-4xl font-bold text-white mb-3">Work in Progress</h2>
                    <p className="text-gray-400 text-lg max-w-md mx-auto mb-8">
                        The <span className="text-electric-orange font-bold uppercase">{currentPage}</span> module is currently being engineered by our team.
                    </p>
                    <button 
                        onClick={() => setCurrentPage(Page.HOME)}
                        className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors border border-slate-600 hover:border-electric-blue font-medium"
                    >
                        <i className="fa-solid fa-arrow-left mr-2"></i> Return to Dashboard
                    </button>
                </div>
            );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 bg-metallic text-slate-100 font-sans selection:bg-electric-orange selection:text-white pb-10 overflow-x-hidden">
      <Navbar 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        user={user} 
        onAuthClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onExportClick={() => setIsExportModalOpen(true)}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      <footer className="bg-slate-900/80 backdrop-blur border-t border-slate-800 py-10 mt-12 relative overflow-hidden">
        {/* Footer Glow */}
        <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-transparent via-electric-blue to-transparent opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            
            {/* Brand Column */}
            <div className="mb-4 md:mb-0">
                <span className="font-bold text-gray-300 text-2xl tracking-tighter block mb-2">TECH<span className="text-electric-blue">TOOLKIT</span></span>
                <p className="text-gray-500 mb-4">Empowering the next generation of automotive technicians with AI-driven tools and career tracking.</p>
                <div className="flex space-x-6">
                    <a href="#" className="text-gray-400 hover:text-electric-orange transition-colors transform hover:scale-110"><i className="fa-brands fa-github text-xl"></i></a>
                    <a href="#" className="text-gray-400 hover:text-electric-blue transition-colors transform hover:scale-110"><i className="fa-brands fa-linkedin text-xl"></i></a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110"><i className="fa-brands fa-instagram text-xl"></i></a>
                </div>
            </div>

            {/* Contact Column */}
            <div className="text-center md:text-left">
                <h3 className="text-white font-bold uppercase tracking-wider mb-4 border-b border-slate-700 pb-2 inline-block md:block">Contact Developer</h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-center md:justify-start group">
                        <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-electric-blue group-hover:text-white transition-colors">
                            <i className="fa-solid fa-user text-electric-blue group-hover:text-white"></i>
                        </div>
                        <span className="text-gray-300 font-medium">Shenol Fonseka</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start group">
                        <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-green-600 group-hover:text-white transition-colors">
                            <i className="fa-solid fa-phone text-green-500 group-hover:text-white"></i>
                        </div>
                        <a href="tel:0741700449" className="text-gray-400 hover:text-white transition-colors">0741700449</a>
                    </div>
                    <div className="flex items-center justify-center md:justify-start group">
                        <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-red-500 group-hover:text-white transition-colors">
                            <i className="fa-solid fa-envelope text-red-400 group-hover:text-white"></i>
                        </div>
                        <a href="mailto:shenolfonseka0@gmail.com" className="text-gray-400 hover:text-white transition-colors">shenolfonseka0@gmail.com</a>
                    </div>
                </div>
            </div>

            {/* Copyright Column */}
            <div className="text-center md:text-right flex flex-col justify-end">
                <p className="text-gray-500">&copy; {new Date().getFullYear()} Shenol Fonseka.</p>
                <p className="text-gray-600 text-xs mt-1">All Rights Reserved. AETI Education Project.</p>
            </div>
        </div>
      </footer>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onLogin={handleLogin}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);