
import React from 'react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-600 rounded-2xl w-full max-w-md shadow-[0_0_50px_rgba(59,130,246,0.2)] overflow-hidden relative">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white z-10"
        >
            <i className="fa-solid fa-xmark text-2xl"></i>
        </button>

        <div className="h-32 bg-gradient-to-r from-electric-blue to-purple-600 relative">
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                <div className="w-24 h-24 rounded-full bg-slate-900 border-4 border-slate-900 flex items-center justify-center shadow-xl">
                    <i className="fa-solid fa-user-astronaut text-4xl text-gray-300"></i>
                </div>
            </div>
        </div>

        <div className="pt-14 pb-8 px-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-1">{user.displayName}</h2>
            <p className="text-electric-blue font-medium mb-6">{user.email}</p>

            <div className="grid grid-cols-2 gap-4 text-left">
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Role</p>
                    <p className="text-white capitalize"><i className="fa-solid fa-id-badge mr-2 text-electric-orange"></i>{user.role}</p>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                    <p className="text-xs text-gray-500 uppercase font-bold mb-1">Age</p>
                    <p className="text-white"><i className="fa-solid fa-calendar-days mr-2 text-electric-blue"></i>{user.age || 'N/A'}</p>
                </div>
                {user.role === 'worker' && (
                    <div className="col-span-2 bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">Position</p>
                        <p className="text-white"><i className="fa-solid fa-briefcase mr-2 text-green-500"></i>{user.position || 'Technician'}</p>
                    </div>
                )}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
                <button 
                    onClick={onClose}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-bold transition-colors"
                >
                    Close Profile
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
