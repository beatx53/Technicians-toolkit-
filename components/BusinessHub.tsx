
import React, { useState, useEffect } from 'react';
import { Job, Customer } from '../types';

const BusinessHub: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [activeTab, setActiveTab] = useState<'jobs' | 'customers'>('jobs');
  
  // Forms
  const [newJobName, setNewJobName] = useState('');
  const [newJobVehicle, setNewJobVehicle] = useState('');
  
  useEffect(() => {
    const j = localStorage.getItem('tech_toolkit_jobs');
    const c = localStorage.getItem('tech_toolkit_customers');
    if (j) setJobs(JSON.parse(j));
    if (c) setCustomers(JSON.parse(c));
  }, []);

  const saveJobs = (data: Job[]) => {
    setJobs(data);
    localStorage.setItem('tech_toolkit_jobs', JSON.stringify(data));
  };

  const addJob = (status: Job['status']) => {
    if (!newJobName) return;
    const job: Job = {
        id: Date.now().toString(),
        customerName: newJobName,
        vehicle: newJobVehicle || 'Unknown Vehicle',
        description: 'New Repair Job',
        status,
        dateIn: new Date().toISOString()
    };
    saveJobs([...jobs, job]);
    setNewJobName('');
    setNewJobVehicle('');
  };

  const moveJob = (id: string, newStatus: Job['status']) => {
    saveJobs(jobs.map(j => j.id === id ? { ...j, status: newStatus } : j));
  };

  const deleteJob = (id: string) => {
    saveJobs(jobs.filter(j => j.id !== id));
  };

  return (
    <div className="animate-fade-in h-[calc(100vh-200px)] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-2xl font-bold text-white">Business Hub</h2>
            <p className="text-gray-400 text-sm">Manage your workshop workflow.</p>
        </div>
        <div className="bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button 
                onClick={() => setActiveTab('jobs')}
                className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'jobs' ? 'bg-electric-blue text-white shadow' : 'text-gray-400 hover:text-white'}`}
            >
                <i className="fa-solid fa-list-check mr-2"></i> Job Board
            </button>
            <button 
                onClick={() => setActiveTab('customers')}
                className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'customers' ? 'bg-electric-orange text-white shadow' : 'text-gray-400 hover:text-white'}`}
            >
                <i className="fa-solid fa-users mr-2"></i> Customers
            </button>
        </div>
      </div>

      {activeTab === 'jobs' ? (
        <div className="flex-1 overflow-x-auto">
            <div className="flex gap-6 min-w-[800px] h-full">
                {/* Pending Column */}
                <div className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl flex flex-col">
                    <div className="p-4 border-b border-slate-700 bg-slate-800/50 rounded-t-xl flex justify-between items-center">
                        <span className="font-bold text-gray-300 uppercase text-xs tracking-wider">Pending</span>
                        <span className="bg-slate-700 text-white text-xs px-2 py-0.5 rounded-full">{jobs.filter(j => j.status === 'pending').length}</span>
                    </div>
                    <div className="p-4 flex-1 space-y-3 overflow-y-auto">
                        <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 border-dashed">
                             <input 
                                value={newJobName}
                                onChange={(e) => setNewJobName(e.target.value)}
                                placeholder="Customer Name..."
                                className="w-full bg-transparent text-sm text-white mb-2 focus:outline-none"
                             />
                             <input 
                                value={newJobVehicle}
                                onChange={(e) => setNewJobVehicle(e.target.value)}
                                placeholder="Vehicle Info..."
                                className="w-full bg-transparent text-xs text-gray-400 mb-2 focus:outline-none"
                             />
                             <button onClick={() => addJob('pending')} className="w-full py-1 bg-slate-700 hover:bg-slate-600 text-xs text-white rounded">Add Card</button>
                        </div>
                        {jobs.filter(j => j.status === 'pending').map(job => (
                            <div key={job.id} className="bg-slate-800 p-4 rounded-lg border border-slate-700 shadow-sm group">
                                <h4 className="font-bold text-white">{job.customerName}</h4>
                                <p className="text-xs text-electric-blue mb-2">{job.vehicle}</p>
                                <div className="flex justify-between items-center pt-2 border-t border-slate-700/50 mt-2">
                                    <span className="text-[10px] text-gray-500">{new Date(job.dateIn).toLocaleDateString()}</span>
                                    <div className="flex space-x-2">
                                        <button onClick={() => moveJob(job.id, 'in-progress')} className="text-gray-400 hover:text-blue-400"><i className="fa-solid fa-arrow-right"></i></button>
                                        <button onClick={() => deleteJob(job.id)} className="text-gray-400 hover:text-red-400"><i className="fa-solid fa-trash"></i></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* In Progress */}
                <div className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl flex flex-col">
                    <div className="p-4 border-b border-slate-700 bg-slate-800/50 rounded-t-xl flex justify-between items-center">
                        <span className="font-bold text-blue-400 uppercase text-xs tracking-wider">In Progress</span>
                        <span className="bg-blue-900/50 text-blue-200 text-xs px-2 py-0.5 rounded-full">{jobs.filter(j => j.status === 'in-progress').length}</span>
                    </div>
                    <div className="p-4 flex-1 space-y-3 overflow-y-auto">
                        {jobs.filter(j => j.status === 'in-progress').map(job => (
                             <div key={job.id} className="bg-slate-800 p-4 rounded-lg border-l-4 border-blue-500 shadow-sm">
                                <h4 className="font-bold text-white">{job.customerName}</h4>
                                <p className="text-xs text-gray-400 mb-2">{job.vehicle}</p>
                                <div className="flex justify-between items-center mt-2">
                                    <button onClick={() => moveJob(job.id, 'pending')} className="text-gray-500 hover:text-white text-xs"><i className="fa-solid fa-arrow-left"></i></button>
                                    <button onClick={() => moveJob(job.id, 'completed')} className="text-green-500 hover:text-green-400"><i className="fa-solid fa-check"></i> Complete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Completed */}
                <div className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl flex flex-col">
                    <div className="p-4 border-b border-slate-700 bg-slate-800/50 rounded-t-xl flex justify-between items-center">
                        <span className="font-bold text-green-400 uppercase text-xs tracking-wider">Completed</span>
                        <span className="bg-green-900/50 text-green-200 text-xs px-2 py-0.5 rounded-full">{jobs.filter(j => j.status === 'completed').length}</span>
                    </div>
                    <div className="p-4 flex-1 space-y-3 overflow-y-auto">
                         {jobs.filter(j => j.status === 'completed').map(job => (
                             <div key={job.id} className="bg-slate-800 p-4 rounded-lg border border-slate-700 opacity-60 hover:opacity-100 transition-opacity">
                                <div className="flex items-center mb-1">
                                    <i className="fa-solid fa-circle-check text-green-500 mr-2 text-xs"></i>
                                    <h4 className="font-bold text-gray-300 line-through">{job.customerName}</h4>
                                </div>
                                <p className="text-xs text-gray-500">{job.vehicle}</p>
                                <div className="text-right mt-2">
                                    <button onClick={() => deleteJob(job.id)} className="text-xs text-red-500 hover:underline">Archive</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      ) : (
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fa-solid fa-address-book text-3xl text-gray-500"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Customer Database</h3>
            <p className="text-gray-400 mb-6">Store customer contact details and vehicle history.</p>
            <button className="bg-electric-orange hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-bold">
                Add First Customer
            </button>
        </div>
      )}
    </div>
  );
};

export default BusinessHub;
