import React, { useState, useEffect } from 'react';
import { MaintenanceLog } from '../types';

interface ServiceInterval {
    name: string;
    intervalMiles: number;
    icon: string;
    color: string;
}

const SERVICE_SCHEDULE: ServiceInterval[] = [
    { name: 'Oil Change', intervalMiles: 5000, icon: 'fa-oil-can', color: 'text-amber-500' },
    { name: 'Tire Rotation', intervalMiles: 6000, icon: 'fa-arrows-rotate', color: 'text-blue-500' },
    { name: 'Brake Inspection', intervalMiles: 12000, icon: 'fa-circle-stop', color: 'text-red-500' },
    { name: 'Air Filter', intervalMiles: 15000, icon: 'fa-wind', color: 'text-gray-300' },
    { name: 'Coolant Flush', intervalMiles: 30000, icon: 'fa-temperature-low', color: 'text-green-500' },
    { name: 'Spark Plugs', intervalMiles: 60000, icon: 'fa-bolt', color: 'text-yellow-400' },
];

const MaintenanceTracker: React.FC = () => {
    const [currentMileage, setCurrentMileage] = useState<number>(0);
    const [logs, setLogs] = useState<MaintenanceLog[]>([]);
    
    // Form State
    const [serviceName, setServiceName] = useState(SERVICE_SCHEDULE[0].name);
    const [serviceDate, setServiceDate] = useState(new Date().toISOString().split('T')[0]);
    const [serviceMileage, setServiceMileage] = useState('');
    const [serviceNotes, setServiceNotes] = useState('');
    const [showForm, setShowForm] = useState(false);

    // Load Data
    useEffect(() => {
        const storedLogs = localStorage.getItem('tech_toolkit_maintenance_logs');
        const storedMileage = localStorage.getItem('tech_toolkit_mileage');
        
        if (storedLogs) setLogs(JSON.parse(storedLogs));
        if (storedMileage) setCurrentMileage(parseInt(storedMileage));
    }, []);

    // Save Data Handler
    const handleUpdateMileage = (miles: number) => {
        setCurrentMileage(miles);
        localStorage.setItem('tech_toolkit_mileage', miles.toString());
    };

    const handleAddLog = (e: React.FormEvent) => {
        e.preventDefault();
        const newLog: MaintenanceLog = {
            id: Date.now().toString(),
            serviceName,
            date: serviceDate,
            mileage: parseInt(serviceMileage),
            notes: serviceNotes
        };

        const updatedLogs = [newLog, ...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setLogs(updatedLogs);
        localStorage.setItem('tech_toolkit_maintenance_logs', JSON.stringify(updatedLogs));
        
        // If the service mileage is higher than current, update current
        if (newLog.mileage > currentMileage) {
            handleUpdateMileage(newLog.mileage);
        }

        // Reset Form
        setServiceNotes('');
        setServiceMileage('');
        setShowForm(false);
    };

    const getMilesSinceService = (serviceName: string) => {
        const lastService = logs.find(log => log.serviceName === serviceName);
        if (!lastService) return currentMileage; // If never done, assume full duration used
        return currentMileage - lastService.mileage;
    };

    const deleteLog = (id: string) => {
        const updatedLogs = logs.filter(l => l.id !== id);
        setLogs(updatedLogs);
        localStorage.setItem('tech_toolkit_maintenance_logs', JSON.stringify(updatedLogs));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
            {/* Left Column: Stats & Reminders */}
            <div className="lg:col-span-1 space-y-6">
                {/* Odometer Card */}
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <i className="fa-solid fa-gauge-high text-8xl text-white"></i>
                    </div>
                    <h3 className="text-gray-400 text-sm uppercase tracking-wider font-bold mb-2">Vehicle Odometer</h3>
                    <div className="flex items-end space-x-2">
                        <input 
                            type="number" 
                            value={currentMileage || ''}
                            onChange={(e) => handleUpdateMileage(parseInt(e.target.value) || 0)}
                            className="bg-transparent text-4xl font-mono text-electric-blue font-bold border-b-2 border-slate-700 focus:border-electric-blue focus:outline-none w-full max-w-[200px]"
                            placeholder="0"
                        />
                        <span className="text-gray-500 mb-2">mi</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Update this to refresh service reminders.</p>
                </div>

                {/* Upcoming Service Reminders */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-lg">
                    <h3 className="text-white font-bold text-lg mb-4 flex items-center">
                        <i className="fa-solid fa-bell text-electric-orange mr-2"></i> Service Status
                    </h3>
                    <div className="space-y-5">
                        {SERVICE_SCHEDULE.map((item) => {
                            const milesUsed = getMilesSinceService(item.name);
                            const milesRemaining = item.intervalMiles - milesUsed;
                            const percentage = Math.min(100, Math.max(0, (milesRemaining / item.intervalMiles) * 100));
                            
                            // Color Logic
                            let statusColor = 'bg-green-500';
                            let textColor = 'text-green-400';
                            if (percentage < 20) { statusColor = 'bg-red-500'; textColor = 'text-red-400'; }
                            else if (percentage < 40) { statusColor = 'bg-yellow-500'; textColor = 'text-yellow-400'; }

                            return (
                                <div key={item.name} className="relative">
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="flex items-center">
                                            <div className={`w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center mr-3 ${item.color}`}>
                                                <i className={`fa-solid ${item.icon}`}></i>
                                            </div>
                                            <div>
                                                <span className="text-gray-200 font-bold text-sm block">{item.name}</span>
                                                <span className="text-gray-500 text-xs">{item.intervalMiles.toLocaleString()} mi interval</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`text-xs font-bold ${textColor}`}>
                                                {milesRemaining > 0 ? `${milesRemaining.toLocaleString()} mi left` : 'OVERDUE'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full ${statusColor} shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-all duration-1000`} 
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Right Column: Log Entry & History */}
            <div className="lg:col-span-2 space-y-6">
                
                {/* Action Bar */}
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white">Maintenance Log</h2>
                    <button 
                        onClick={() => setShowForm(!showForm)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${showForm ? 'bg-slate-700 text-white' : 'bg-electric-blue text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]'}`}
                    >
                        <i className={`fa-solid ${showForm ? 'fa-minus' : 'fa-plus'} mr-2`}></i>
                        {showForm ? 'Cancel' : 'Log Service'}
                    </button>
                </div>

                {/* Add Service Form */}
                {showForm && (
                    <div className="bg-slate-800 border border-slate-600 rounded-xl p-6 animate-fade-in-up">
                        <form onSubmit={handleAddLog} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Service Type</label>
                                    <div className="relative">
                                        <select 
                                            value={serviceName} 
                                            onChange={(e) => setServiceName(e.target.value)}
                                            className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-white appearance-none focus:border-electric-blue focus:outline-none"
                                        >
                                            {SERVICE_SCHEDULE.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                                            <option value="Battery Replacement">Battery Replacement</option>
                                            <option value="Wiper Blades">Wiper Blades</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <i className="fa-solid fa-chevron-down absolute right-3 top-3.5 text-gray-500 text-xs pointer-events-none"></i>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Date Performed</label>
                                    <input 
                                        type="date"
                                        required
                                        value={serviceDate}
                                        onChange={(e) => setServiceDate(e.target.value)}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-electric-blue focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Mileage at Service</label>
                                    <input 
                                        type="number"
                                        required
                                        min="0"
                                        value={serviceMileage}
                                        onChange={(e) => setServiceMileage(e.target.value)}
                                        placeholder={currentMileage.toString()}
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-electric-blue focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Notes (Optional)</label>
                                    <input 
                                        type="text"
                                        value={serviceNotes}
                                        onChange={(e) => setServiceNotes(e.target.value)}
                                        placeholder="Brand of oil, tire location, etc."
                                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-electric-blue focus:outline-none"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end pt-2">
                                <button type="submit" className="bg-electric-orange hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition-colors">
                                    <i className="fa-solid fa-save mr-2"></i> Save Record
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* History Timeline */}
                <div className="bg-slate-900/50 rounded-xl border border-slate-700 p-6 min-h-[400px]">
                    {logs.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500 py-10">
                            <i className="fa-solid fa-clipboard-list text-5xl mb-4 opacity-30"></i>
                            <p>No service history found.</p>
                            <p className="text-sm">Log your first service to track maintenance.</p>
                        </div>
                    ) : (
                        <div className="relative border-l-2 border-slate-700 ml-3 space-y-8 py-2">
                            {logs.map((log) => (
                                <div key={log.id} className="relative pl-8 group">
                                    {/* Timeline Dot */}
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-800 border-2 border-electric-blue group-hover:bg-electric-blue transition-colors"></div>
                                    
                                    <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-slate-500 transition-all shadow-md">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h4 className="font-bold text-white text-lg">{log.serviceName}</h4>
                                                <p className="text-electric-blue font-mono text-sm">
                                                    <i className="fa-solid fa-gauge mr-2"></i>{log.mileage.toLocaleString()} mi
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-gray-400 text-sm block">{new Date(log.date).toLocaleDateString()}</span>
                                                <button onClick={() => deleteLog(log.id)} className="text-slate-600 hover:text-red-500 transition-colors mt-2" title="Delete Log">
                                                    <i className="fa-solid fa-trash text-sm"></i>
                                                </button>
                                            </div>
                                        </div>
                                        {log.notes && (
                                            <div className="mt-3 text-gray-400 text-sm bg-slate-900/50 p-2 rounded border border-slate-700/50">
                                                <i className="fa-solid fa-note-sticky mr-2 opacity-50"></i> {log.notes}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MaintenanceTracker;