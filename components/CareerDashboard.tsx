
import React, { useState, useEffect } from 'react';
import { Skill, Certification, CareerStats, Achievement } from '../types';

// --- INITIAL EMPTY DATA (REALISTIC START) ---
const INITIAL_SKILLS: Skill[] = [
    { id: 's1', name: 'Engine Repair', level: 0, category: 'technical' },
    { id: 's2', name: 'Electrical Diagnostics', level: 0, category: 'technical' },
    { id: 's3', name: 'Braking Systems', level: 0, category: 'technical' },
    { id: 's4', name: 'Suspension & Steering', level: 0, category: 'technical' },
    { id: 's5', name: 'Customer Service', level: 0, category: 'soft' },
    { id: 's6', name: 'Shop Management', level: 0, category: 'management' },
];

const INITIAL_CERTS: Certification[] = [
    { id: 'c1', code: 'A1', name: 'Engine Repair', status: 'locked', description: 'Diagnosis and repair of engines.' },
    { id: 'c2', code: 'A2', name: 'Auto Transmission', status: 'locked', description: 'Automatic transmission/transaxle.' },
    { id: 'c3', code: 'A3', name: 'Manual Drivetrain', status: 'locked', description: 'Clutches, manual transmissions, axles.' },
    { id: 'c4', code: 'A4', name: 'Suspension & Steering', status: 'locked', description: 'Alignment, shocks, struts, steering.' },
    { id: 'c5', code: 'A5', name: 'Brakes', status: 'locked', description: 'Hydraulic systems, drum, disc, parking brakes.' },
    { id: 'c6', code: 'A6', name: 'Electrical/Electronic', status: 'locked', description: 'General electrical, battery, starting, charging.' },
    { id: 'c7', code: 'A7', name: 'Heating & A/C', status: 'locked', description: 'Refrigeration systems, heating, controls.' },
    { id: 'c8', code: 'A8', name: 'Engine Performance', status: 'locked', description: 'Fuel, air induction, exhaust systems.' },
];

const INITIAL_STATS: CareerStats = {
    totalHours: 0,
    jobsCompleted: 0,
    level: 1,
    currentXp: 0,
    nextLevelXp: 1000 // Easier start
};

const CareerDashboard: React.FC = () => {
    // --- STATE ---
    const [stats, setStats] = useState<CareerStats>(INITIAL_STATS);
    const [skills, setSkills] = useState<Skill[]>(INITIAL_SKILLS);
    const [certs, setCerts] = useState<Certification[]>(INITIAL_CERTS);
    const [achievements, setAchievements] = useState<Achievement[]>([]);

    // Modals & Inputs
    const [isLogHoursOpen, setIsLogHoursOpen] = useState(false);
    const [logHoursValue, setLogHoursValue] = useState('');
    const [logJobsValue, setLogJobsValue] = useState('');

    // --- PERSISTENCE & INITIALIZATION ---
    useEffect(() => {
        const savedStats = localStorage.getItem('tech_toolkit_stats');
        const savedSkills = localStorage.getItem('tech_toolkit_skills');
        const savedCerts = localStorage.getItem('tech_toolkit_certs');
        const savedAch = localStorage.getItem('tech_toolkit_achievements');

        if (savedStats) setStats(JSON.parse(savedStats));
        if (savedSkills) setSkills(JSON.parse(savedSkills));
        if (savedCerts) setCerts(JSON.parse(savedCerts));
        if (savedAch) setAchievements(JSON.parse(savedAch));
    }, []);

    const saveData = (
        newStats: CareerStats, 
        newSkills: Skill[], 
        newCerts: Certification[], 
        newAch: Achievement[]
    ) => {
        setStats(newStats);
        setSkills(newSkills);
        setCerts(newCerts);
        setAchievements(newAch);

        localStorage.setItem('tech_toolkit_stats', JSON.stringify(newStats));
        localStorage.setItem('tech_toolkit_skills', JSON.stringify(newSkills));
        localStorage.setItem('tech_toolkit_certs', JSON.stringify(newCerts));
        localStorage.setItem('tech_toolkit_achievements', JSON.stringify(newAch));
    };

    // --- ACHIEVEMENT SYSTEM ---
    const checkAchievements = (currentStats: CareerStats, currentCerts: Certification[]) => {
        const newAch = [...achievements];
        const earnedIds = new Set(newAch.map(a => a.id));
        let added = false;

        const award = (id: string, title: string, icon: string) => {
            if (!earnedIds.has(id)) {
                newAch.push({ id, title, icon, dateEarned: new Date().toISOString() });
                added = true;
                // Bonus XP for achievement
                currentStats.currentXp += 200; 
                alert(`🏆 ACHIEVEMENT UNLOCKED: ${title}`);
            }
        };

        // Milestone Logic
        if (currentStats.totalHours >= 10) award('a_hours_10', 'Rookie Wrench', 'fa-wrench');
        if (currentStats.totalHours >= 100) award('a_hours_100', 'Dedicated Mechanic', 'fa-clock');
        if (currentStats.jobsCompleted >= 1) award('a_job_1', 'First Paycheck', 'fa-money-bill');
        if (currentStats.jobsCompleted >= 50) award('a_job_50', 'Shop Reliable', 'fa-handshake');
        
        const acquiredCerts = currentCerts.filter(c => c.status === 'acquired').length;
        if (acquiredCerts >= 1) award('a_cert_1', 'Certified Pro', 'fa-certificate');
        if (acquiredCerts >= 8) award('a_cert_master', 'Master Technician', 'fa-star');

        return { updatedAchievements: newAch, updatedStats: currentStats, hasChanges: added };
    };

    // --- HANDLERS ---

    const handleLogWork = () => {
        const hours = parseFloat(logHoursValue) || 0;
        const jobs = parseInt(logJobsValue) || 0;
        
        if (hours === 0 && jobs === 0) return;
        
        let newStats = { ...stats };
        newStats.totalHours += hours;
        newStats.jobsCompleted += jobs;
        
        // XP Calculation: 50 XP per hour, 100 XP per job
        const xpGain = (hours * 50) + (jobs * 100);
        newStats.currentXp += xpGain;

        // Check for Level Up
        const requiredXp = newStats.level * 1000;
        if (newStats.currentXp >= requiredXp) {
            newStats.level += 1;
            newStats.nextLevelXp = (newStats.level) * 1000 + 1000;
            alert(`🎉 LEVEL UP! You are now Level ${newStats.level}`);
        }

        // Check Achievements
        const { updatedAchievements, updatedStats } = checkAchievements(newStats, certs);

        saveData(updatedStats, skills, certs, updatedAchievements);
        setLogHoursValue('');
        setLogJobsValue('');
        setIsLogHoursOpen(false);
    };

    const toggleCertStatus = (id: string) => {
        const newCerts = certs.map(c => {
            if (c.id !== id) return c;
            
            // Cycle: Locked -> In-Progress -> Acquired
            let newStatus: Certification['status'] = 'locked';
            
            if (c.status === 'locked') {
                newStatus = 'in-progress'; // Studying
            }
            else if (c.status === 'in-progress') {
                newStatus = 'acquired'; // Passed
            }
            else {
                return c; // Cannot un-acquire easily to prevent accidental XP loss (for now just stop)
            }
            return { ...c, status: newStatus };
        });

        // XP Reward for Passing
        let newStats = { ...stats };
        const cert = newCerts.find(c => c.id === id);
        
        if (cert?.status === 'acquired' && certs.find(c => c.id === id)?.status !== 'acquired') {
            newStats.currentXp += 1000; // Massive XP for certification
            alert("🎓 CONGRATULATIONS! Certification Passed (+1000 XP)");
        }

        const { updatedAchievements, updatedStats } = checkAchievements(newStats, newCerts);
        saveData(updatedStats, skills, newCerts, updatedAchievements);
    };

    const updateSkill = (id: string, delta: number) => {
        const newSkills = skills.map(s => {
            if (s.id !== id) return s;
            const newLevel = Math.min(100, Math.max(0, s.level + delta));
            return { ...s, level: newLevel };
        });
        saveData(stats, newSkills, certs, achievements);
    };

    const xpPercentage = Math.min(100, (stats.currentXp / stats.nextLevelXp) * 100);

    return (
        <div className="space-y-8 animate-fade-in">
            {/* --- HERO SECTION: Level & Stats --- */}
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,0,0,0.3)] relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-electric-blue/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                    {/* Level Badge */}
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-electric-blue flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
                            <div className="text-center">
                                <span className="block text-xs text-gray-400 font-bold uppercase">Level</span>
                                <span className="block text-4xl font-black text-white leading-none">{stats.level}</span>
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-electric-orange text-white text-xs font-bold px-2 py-1 rounded-full border border-slate-900 shadow-md">
                            TECH
                        </div>
                    </div>

                    {/* Stats Bar */}
                    <div className="flex-1 w-full">
                        <div className="flex justify-between items-end mb-2">
                            <div>
                                <h2 className="text-2xl font-bold text-white">Technician Progress</h2>
                                <p className="text-gray-400 text-sm">Next Rank in {stats.nextLevelXp - stats.currentXp} XP</p>
                            </div>
                            <div className="text-right">
                                <span className="text-electric-blue font-mono font-bold">{stats.currentXp}</span>
                                <span className="text-gray-600 mx-1">/</span>
                                <span className="text-gray-400 font-mono">{stats.nextLevelXp} XP</span>
                            </div>
                        </div>
                        <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                            <div 
                                className="h-full bg-gradient-to-r from-blue-600 via-electric-blue to-cyan-400 shadow-[0_0_15px_rgba(59,130,246,0.6)] transition-all duration-1000"
                                style={{ width: `${xpPercentage}%` }}
                            ></div>
                        </div>
                        <div className="flex flex-wrap gap-4 mt-4">
                            <div className="flex items-center text-sm text-gray-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                                <i className="fa-solid fa-clock text-gray-500 mr-2"></i>
                                <span className="font-bold text-white mr-1">{stats.totalHours}</span> Hours Logged
                            </div>
                            <div className="flex items-center text-sm text-gray-300 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                                <i className="fa-solid fa-clipboard-check text-gray-500 mr-2"></i>
                                <span className="font-bold text-white mr-1">{stats.jobsCompleted}</span> Jobs Done
                            </div>
                            <button 
                                onClick={() => setIsLogHoursOpen(true)}
                                className="ml-auto text-sm bg-electric-blue hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg font-bold transition-all shadow-lg hover:shadow-blue-500/25 flex items-center"
                            >
                                <i className="fa-solid fa-plus mr-1"></i> Log Work
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* --- SKILL MATRIX --- */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 h-fit">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                        <i className="fa-solid fa-chart-simple text-green-500 mr-3"></i> Skill Proficiency
                    </h3>
                    <div className="space-y-5">
                        {skills.map(skill => (
                            <div key={skill.id} className="group">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">{skill.name}</span>
                                    <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => updateSkill(skill.id, -5)} className="text-gray-500 hover:text-red-400"><i className="fa-solid fa-minus-circle"></i></button>
                                        <span className="text-xs font-mono text-electric-blue">{skill.level}%</span>
                                        <button onClick={() => updateSkill(skill.id, 5)} className="text-gray-500 hover:text-green-400"><i className="fa-solid fa-plus-circle"></i></button>
                                    </div>
                                    <span className={`text-xs font-bold opacity-100 group-hover:opacity-0 transition-opacity absolute right-12 ${skill.level > 80 ? 'text-green-400' : 'text-gray-500'}`}>{skill.level}%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                                    <div 
                                        className={`h-full rounded-full transition-all duration-500 ${skill.category === 'soft' ? 'bg-purple-500' : 'bg-green-500'}`}
                                        style={{ width: `${skill.level}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 p-4 bg-slate-900 rounded-lg text-xs text-gray-500 leading-relaxed border border-slate-800">
                        <i className="fa-solid fa-circle-info mr-2"></i>
                        Update these sliders as you gain confidence in specific areas.
                    </div>
                </div>

                {/* --- CERTIFICATION TRACKER --- */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                        <i className="fa-solid fa-certificate text-yellow-500 mr-3"></i> Certifications (ASE)
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-600">
                        {certs.map(cert => (
                            <button 
                                key={cert.id} 
                                onClick={() => toggleCertStatus(cert.id)}
                                disabled={cert.status === 'acquired'}
                                className={`text-left p-3 rounded-lg border transition-all relative overflow-hidden group ${
                                    cert.status === 'acquired' 
                                    ? 'bg-slate-800 border-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.1)] cursor-default' 
                                    : cert.status === 'in-progress'
                                    ? 'bg-slate-800 border-blue-500/50 cursor-pointer hover:bg-slate-700'
                                    : 'bg-slate-900 border-slate-700 opacity-60 hover:opacity-100 cursor-pointer'
                                }`}
                            >
                                {cert.status === 'acquired' && (
                                    <div className="absolute top-0 right-0 bg-green-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-bl">ACQUIRED</div>
                                )}
                                {cert.status === 'in-progress' && (
                                    <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl">STUDYING</div>
                                )}
                                
                                <div className="flex items-center mb-1">
                                    <div className={`w-8 h-8 rounded flex items-center justify-center font-black text-sm mr-3 ${
                                        cert.status === 'acquired' ? 'bg-green-500 text-black' : 'bg-slate-700 text-gray-400'
                                    }`}>
                                        {cert.code}
                                    </div>
                                    <div>
                                        <h4 className={`font-bold text-sm ${cert.status === 'acquired' ? 'text-white' : 'text-gray-300'}`}>{cert.name}</h4>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 line-clamp-2">{cert.description}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- ACHIEVEMENTS --- */}
            <div className="bg-slate-800/30 border border-slate-700 rounded-xl p-6">
                <h3 className="text-xl font-bold text-white mb-6">Unlocked Achievements</h3>
                <div className="flex flex-wrap gap-4">
                    {achievements.length === 0 ? (
                        <div className="text-gray-500 text-sm italic w-full text-center py-4 bg-slate-900/50 rounded-lg">
                            No achievements yet. Start logging hours to earn badges!
                        </div>
                    ) : (
                        achievements.map(ach => (
                            <div key={ach.id} className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 shadow-md animate-fade-in-up">
                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mr-3 border border-slate-600">
                                    <i className={`fa-solid ${ach.icon} text-electric-orange`}></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-white text-sm">{ach.title}</h4>
                                    <p className="text-xs text-gray-500">{new Date(ach.dateEarned).toLocaleDateString()}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Log Work Modal */}
            {isLogHoursOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="bg-slate-900 border border-slate-600 rounded-xl p-6 w-full max-w-sm shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-2">Log Daily Activity</h3>
                        <p className="text-sm text-gray-400 mb-6">Track your work to earn XP and level up.</p>
                        
                        <div className="space-y-4 mb-6">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase">Hours Worked</label>
                                <input
                                    type="number"
                                    autoFocus
                                    value={logHoursValue}
                                    onChange={(e) => setLogHoursValue(e.target.value)}
                                    placeholder="e.g. 8"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-electric-blue focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase">Jobs Completed</label>
                                <input
                                    type="number"
                                    value={logJobsValue}
                                    onChange={(e) => setLogJobsValue(e.target.value)}
                                    placeholder="e.g. 3"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-electric-blue focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex space-x-3">
                            <button 
                                onClick={() => setIsLogHoursOpen(false)}
                                className="flex-1 py-3 rounded-lg bg-slate-800 text-gray-300 hover:bg-slate-700 font-medium transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleLogWork}
                                className="flex-1 py-3 rounded-lg bg-electric-blue text-white hover:bg-blue-600 font-bold transition-colors shadow-lg"
                            >
                                Submit Log
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CareerDashboard;
