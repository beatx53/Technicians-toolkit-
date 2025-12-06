
import React, { useState } from 'react';
import { Page, UserProfile } from '../types';
import ProfileModal from './ProfileModal';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  user: UserProfile | null;
  onAuthClick: () => void;
  onLogout: () => void;
  onExportClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage, user, onAuthClick, onLogout, onExportClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navLinks = [
    { id: Page.HOME, label: 'Diagnostics', icon: 'fa-wrench' },
    { id: Page.LEARNING, label: 'Courses', icon: 'fa-graduation-cap' },
    { id: Page.MAINTENANCE, label: 'Tracker', icon: 'fa-clipboard-check' },
    { id: Page.BUILDERS, label: 'Builders', icon: 'fa-layer-group' },
    { id: Page.WIRING, label: 'Wiring', icon: 'fa-diagram-project' },
    { id: Page.COMMUNITY, label: 'Community', icon: 'fa-users' },
    { id: Page.FINANCE, label: 'Finance', icon: 'fa-chart-line' },
    { id: Page.BUSINESS, label: 'Business', icon: 'fa-briefcase' },
    { id: Page.ABOUT, label: 'About', icon: 'fa-info-circle' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setPage(Page.HOME)}>
              <i className="fa-solid fa-gear text-electric-orange text-3xl animate-spin-slow mr-2"></i>
              <span className="text-xl font-bold tracking-wider text-white">
                TECH<span className="text-electric-blue">TOOLKIT</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:block">
              <div className="ml-4 flex items-baseline space-x-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => setPage(link.id)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      currentPage === link.id
                        ? 'bg-slate-800 text-electric-blue border border-slate-700'
                        : 'text-gray-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    <i className={`fa-solid ${link.icon} mr-2`}></i>
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Section: Export & Auth */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                  onClick={onExportClick}
                  className="text-gray-400 hover:text-electric-orange transition-colors"
                  title="Install App / Export"
              >
                  <i className="fa-solid fa-download text-lg"></i>
              </button>

              {user ? (
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={() => setIsProfileOpen(true)}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center group"
                  >
                    <span>Welcome, <span className="text-electric-orange font-semibold group-hover:underline">{user.displayName}</span></span>
                    <div className="w-8 h-8 rounded-full bg-slate-800 ml-2 flex items-center justify-center border border-slate-600 group-hover:border-electric-blue">
                         <i className="fa-solid fa-user text-xs"></i>
                    </div>
                  </button>
                  <button
                    onClick={onLogout}
                    className="bg-slate-800 hover:bg-red-900/30 text-white px-4 py-2 rounded-md text-sm font-medium border border-slate-600 transition-all"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={onAuthClick}
                  className="bg-electric-blue hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-bold shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all"
                >
                  Sign In / Up
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="-mr-2 flex lg:hidden items-center space-x-4">
              <button
                  onClick={onExportClick}
                  className="text-electric-orange p-2"
                  title="Install App"
              >
                  <i className="fa-solid fa-download text-lg"></i>
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none"
              >
                <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setPage(link.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium ${
                    currentPage === link.id
                      ? 'bg-slate-800 text-electric-blue'
                      : 'text-gray-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  <i className={`fa-solid ${link.icon} mr-2 w-6`}></i>
                  {link.label}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-700 mt-2">
                {user ? (
                  <div className="px-3">
                     <button 
                        onClick={() => { setIsProfileOpen(true); setIsMobileMenuOpen(false); }}
                        className="text-sm text-gray-400 mb-2 flex items-center w-full"
                     >
                        <i className="fa-solid fa-user mr-2"></i>
                        Logged in as {user.displayName}
                    </button>
                    <button onClick={onLogout} className="w-full text-left text-red-400 font-medium mt-2">Logout</button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      onAuthClick();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-electric-blue text-white px-3 py-2 rounded-md font-bold text-center"
                  >
                    Sign In / Up
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {user && (
          <ProfileModal 
            isOpen={isProfileOpen} 
            onClose={() => setIsProfileOpen(false)} 
            user={user} 
          />
      )}
    </>
  );
};

export default Navbar;
