import React, { useState } from 'react';
import { mockAuth } from '../services/firebaseConfig';
import { UserProfile, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserProfile) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [age, setAge] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [position, setPosition] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate Network Delay & Email Sending
    setTimeout(async () => {
      let user: UserProfile;
      
      if (isLogin) {
        user = await mockAuth.signIn(email);
      } else {
        user = await mockAuth.signUp({
            email,
            displayName,
            age,
            role,
            position: role === 'worker' ? position : 'N/A'
        });
      }

      setIsLoading(false);
      setShowSuccess(true);
      
      // Close modal after success animation
      setTimeout(() => {
        onLogin(user);
        setShowSuccess(false);
        onClose();
        // Reset form
        setEmail('');
        setPassword('');
        setDisplayName('');
        setAge('');
        setRole('student');
        setPosition('');
      }, 2000);

    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-600 rounded-2xl p-1 w-full max-w-lg shadow-[0_0_50px_rgba(59,130,246,0.15)] relative overflow-hidden">
        
        {/* Animated Background Gradient */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-electric-blue via-electric-orange to-electric-blue animate-[gradient_3s_ease_infinite] bg-[length:200%_200%]"></div>

        <div className="p-8 relative z-10">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
            </button>

            {showSuccess ? (
                <div className="flex flex-col items-center justify-center py-10 animate-fade-in-up text-center">
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4 border border-green-500/50">
                        <i className="fa-solid fa-check text-4xl text-green-500"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Success!</h3>
                    <p className="text-gray-300">
                        {isLogin ? 'Welcome back!' : 'Account created successfully.'}
                    </p>
                    <div className="mt-6 bg-slate-800 rounded-lg p-3 border border-slate-700 flex items-center space-x-3 text-left w-full max-w-xs">
                        <div className="bg-blue-500/20 p-2 rounded-full">
                            <i className="fa-solid fa-envelope text-blue-400"></i>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Security Alert</p>
                            <p className="text-sm text-gray-300">Login notification sent to <span className="text-white font-medium">{email}</span></p>
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">
                            {isLogin ? 'Technician Login' : 'Join the Crew'}
                        </h2>
                        <p className="text-gray-400 text-sm">
                            Access your tools, track your career, and master the craft.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
                        {/* Fields for Sign Up only */}
                        {!isLogin && (
                            <div className="grid grid-cols-2 gap-4 animate-fade-in-up">
                                <div className="col-span-2">
                                    <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Full Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-electric-blue transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Age</label>
                                    <input
                                        type="number"
                                        required
                                        min="16"
                                        max="99"
                                        value={age}
                                        onChange={(e) => setAge(e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-electric-blue transition-colors"
                                        placeholder="25"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Role</label>
                                    <select
                                        value={role}
                                        onChange={(e) => setRole(e.target.value as UserRole)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-electric-blue transition-colors appearance-none"
                                    >
                                        <option value="student">Student</option>
                                        <option value="worker">Worker</option>
                                    </select>
                                </div>

                                {role === 'worker' && (
                                    <div className="col-span-2 animate-fade-in">
                                        <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Job Position</label>
                                        <input
                                            type="text"
                                            required
                                            value={position}
                                            onChange={(e) => setPosition(e.target.value)}
                                            className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 px-4 text-white focus:outline-none focus:border-electric-blue transition-colors"
                                            placeholder="e.g. Master Tech, Service Advisor"
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Email Address</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                                    <i className="fa-solid fa-envelope"></i>
                                </span>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-all"
                                    placeholder="tech@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">Password</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                                    <i className="fa-solid fa-lock"></i>
                                </span>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full mt-6 bg-gradient-to-r from-electric-blue to-blue-700 text-white font-bold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            {isLoading ? (
                                <span className="flex items-center justify-center">
                                    <i className="fa-solid fa-circle-notch fa-spin mr-2"></i> Processing...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center">
                                    {isLogin ? 'Sign In' : 'Create Account'}
                                    <i className="fa-solid fa-arrow-right ml-2 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1"></i>
                                </span>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                        <p className="text-gray-400 text-sm">
                            {isLogin ? "New to the toolkit? " : "Already have an account? "}
                            <button 
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    // Reset extra fields when switching
                                    setDisplayName('');
                                    setAge('');
                                    setRole('student');
                                }} 
                                className="text-electric-orange hover:text-orange-400 font-bold ml-1 transition-colors"
                            >
                                {isLogin ? 'Sign Up Now' : 'Log In'}
                            </button>
                        </p>
                    </div>
                </>
            )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;