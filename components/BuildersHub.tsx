import React, { useState } from 'react';
import { ResumeData, QuoteData, QuoteItem } from '../types';

const BuildersHub: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'resume' | 'quote'>('resume');

  // --- RESUME STATE ---
  const [resume, setResume] = useState<ResumeData>({
    fullName: '',
    title: '',
    email: '',
    phone: '',
    summary: '',
    skills: '',
    experience: [],
    education: []
  });

  // --- QUOTE STATE ---
  const [quote, setQuote] = useState<QuoteData>({
    customerName: '',
    vehicleInfo: '',
    date: new Date().toISOString().split('T')[0],
    items: [],
    taxRate: 10
  });

  // Resume Handlers
  const addExperience = () => {
    setResume({
      ...resume,
      experience: [...resume.experience, { id: Date.now().toString(), role: '', company: '', duration: '' }]
    });
  };

  const updateExperience = (id: string, field: string, value: string) => {
    setResume({
      ...resume,
      experience: resume.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    });
  };

  const removeExperience = (id: string) => {
    setResume({
        ...resume,
        experience: resume.experience.filter(exp => exp.id !== id)
    });
  };

  // Quote Handlers
  const addQuoteItem = (type: 'part' | 'labor') => {
    setQuote({
        ...quote,
        items: [...quote.items, { id: Date.now().toString(), description: '', qty: 1, price: 0, type }]
    });
  };

  const updateQuoteItem = (id: string, field: string, value: string | number) => {
    setQuote({
        ...quote,
        items: quote.items.map(item => item.id === id ? { ...item, [field]: value } : item)
    });
  };

  const removeQuoteItem = (id: string) => {
      setQuote({
          ...quote,
          items: quote.items.filter(item => item.id !== id)
      });
  };

  const calculateTotal = () => {
      const subtotal = quote.items.reduce((acc, item) => acc + (item.qty * item.price), 0);
      const tax = subtotal * (quote.taxRate / 100);
      return { subtotal, tax, total: subtotal + tax };
  };

  const totals = calculateTotal();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
        {/* Header Switcher */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-900/80 backdrop-blur p-4 rounded-xl border border-slate-700 shadow-lg sticky top-20 z-40">
            <div>
                <h2 className="text-2xl font-bold text-white">Document Builders</h2>
                <p className="text-gray-400 text-sm">Professional tools for your career & business.</p>
            </div>
            <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700 mt-4 sm:mt-0">
                <button
                    onClick={() => setActiveTool('resume')}
                    className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${activeTool === 'resume' ? 'bg-electric-blue text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                    <i className="fa-solid fa-file-user mr-2"></i> Resume
                </button>
                <button
                    onClick={() => setActiveTool('quote')}
                    className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${activeTool === 'quote' ? 'bg-electric-orange text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                    <i className="fa-solid fa-file-invoice-dollar mr-2"></i> Quote
                </button>
            </div>
        </div>

        {activeTool === 'resume' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Editor Column */}
                <div className="space-y-6">
                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">Personal Details</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Full Name</label>
                                <input value={resume.fullName} onChange={(e) => setResume({...resume, fullName: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-electric-blue outline-none" placeholder="John Mechanic" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Job Title</label>
                                <input value={resume.title} onChange={(e) => setResume({...resume, title: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-electric-blue outline-none" placeholder="Master Technician" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Email</label>
                                    <input value={resume.email} onChange={(e) => setResume({...resume, email: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-electric-blue outline-none" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Phone</label>
                                    <input value={resume.phone} onChange={(e) => setResume({...resume, phone: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-electric-blue outline-none" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Professional Summary</label>
                                <textarea value={resume.summary} onChange={(e) => setResume({...resume, summary: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-electric-blue outline-none h-24" placeholder="Briefly describe your expertise..." />
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-2">
                             <h3 className="text-lg font-bold text-white">Experience</h3>
                             <button onClick={addExperience} className="text-xs bg-electric-blue px-2 py-1 rounded text-white hover:bg-blue-600">Add</button>
                        </div>
                        {resume.experience.map((exp, idx) => (
                            <div key={exp.id} className="bg-slate-900 p-4 rounded mb-3 border border-slate-700 relative group">
                                <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 text-gray-500 hover:text-red-500"><i className="fa-solid fa-times"></i></button>
                                <div className="grid grid-cols-2 gap-3 mb-2">
                                    <input value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} className="bg-slate-800 border border-slate-600 rounded p-1.5 text-sm text-white" placeholder="Role (e.g. Lead Tech)" />
                                    <input value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} className="bg-slate-800 border border-slate-600 rounded p-1.5 text-sm text-white" placeholder="Company Name" />
                                </div>
                                <input value={exp.duration} onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded p-1.5 text-sm text-white" placeholder="Duration (e.g. 2018 - Present)" />
                            </div>
                        ))}
                    </div>

                    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                         <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">Skills</h3>
                         <input value={resume.skills} onChange={(e) => setResume({...resume, skills: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:border-electric-blue outline-none" placeholder="Comma separated (e.g. Engine Repair, Diagnostics, Welding)" />
                    </div>
                </div>

                {/* Preview Column */}
                <div className="bg-white text-slate-900 p-8 rounded-sm shadow-2xl min-h-[800px] flex flex-col relative" id="resume-preview">
                    {/* Header */}
                    <div className="border-b-2 border-slate-800 pb-6 mb-6">
                        <h1 className="text-4xl font-bold uppercase tracking-tight text-slate-900">{resume.fullName || 'Your Name'}</h1>
                        <h2 className="text-xl text-electric-blue font-medium mt-1">{resume.title || 'Professional Title'}</h2>
                        <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600">
                            {resume.email && <span><i className="fa-solid fa-envelope mr-2"></i>{resume.email}</span>}
                            {resume.phone && <span><i className="fa-solid fa-phone mr-2"></i>{resume.phone}</span>}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-6">
                        {resume.summary && (
                            <section>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Professional Profile</h3>
                                <p className="text-slate-800 leading-relaxed">{resume.summary}</p>
                            </section>
                        )}

                        {resume.skills && (
                            <section>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Core Competencies</h3>
                                <div className="flex flex-wrap gap-2">
                                    {resume.skills.split(',').map((skill, i) => skill.trim() && (
                                        <span key={i} className="bg-slate-100 px-3 py-1 rounded text-sm font-medium text-slate-700">{skill.trim()}</span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {resume.experience.length > 0 && (
                            <section>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Work Experience</h3>
                                <div className="space-y-4">
                                    {resume.experience.map(exp => (
                                        <div key={exp.id}>
                                            <div className="flex justify-between items-baseline">
                                                <h4 className="font-bold text-lg">{exp.role}</h4>
                                                <span className="text-sm text-slate-500">{exp.duration}</span>
                                            </div>
                                            <p className="text-electric-blue font-medium text-sm">{exp.company}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    <div className="mt-auto pt-8 border-t border-slate-200 text-center text-xs text-slate-400">
                        Generated by Technician Toolkit
                    </div>
                    
                    <button onClick={() => window.print()} className="absolute top-4 right-4 print:hidden bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800 shadow-lg">
                        <i className="fa-solid fa-print mr-2"></i> Print / PDF
                    </button>
                </div>
            </div>
        ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 {/* Quote Editor */}
                 <div className="space-y-6">
                     <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">Customer Info</h3>
                        <div className="space-y-4">
                             <input value={quote.customerName} onChange={(e) => setQuote({...quote, customerName: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white" placeholder="Customer Name" />
                             <input value={quote.vehicleInfo} onChange={(e) => setQuote({...quote, vehicleInfo: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white" placeholder="Vehicle (Year Make Model)" />
                             <div className="flex gap-4">
                                 <input type="date" value={quote.date} onChange={(e) => setQuote({...quote, date: e.target.value})} className="bg-slate-900 border border-slate-700 rounded p-2 text-white flex-1" />
                                 <div className="flex items-center gap-2">
                                     <span className="text-sm text-gray-400">Tax %</span>
                                     <input type="number" value={quote.taxRate} onChange={(e) => setQuote({...quote, taxRate: parseFloat(e.target.value)})} className="bg-slate-900 border border-slate-700 rounded p-2 text-white w-20" />
                                 </div>
                             </div>
                        </div>
                     </div>

                     <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4 border-b border-slate-700 pb-2">
                             <h3 className="text-lg font-bold text-white">Line Items</h3>
                             <div className="space-x-2">
                                 <button onClick={() => addQuoteItem('labor')} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-500">+ Labor</button>
                                 <button onClick={() => addQuoteItem('part')} className="text-xs bg-orange-600 text-white px-3 py-1.5 rounded hover:bg-orange-500">+ Part</button>
                             </div>
                        </div>
                        <div className="space-y-3">
                            {quote.items.map(item => (
                                <div key={item.id} className="grid grid-cols-12 gap-2 bg-slate-900 p-2 rounded border border-slate-700 items-center">
                                    <div className="col-span-1 text-center">
                                        <i className={`fa-solid ${item.type === 'labor' ? 'fa-wrench text-blue-500' : 'fa-gear text-orange-500'}`}></i>
                                    </div>
                                    <div className="col-span-5">
                                        <input value={item.description} onChange={(e) => updateQuoteItem(item.id, 'description', e.target.value)} className="w-full bg-transparent text-sm text-white focus:outline-none" placeholder="Description" />
                                    </div>
                                    <div className="col-span-2">
                                        <input type="number" value={item.qty} onChange={(e) => updateQuoteItem(item.id, 'qty', parseFloat(e.target.value))} className="w-full bg-slate-800 border border-slate-600 rounded px-1 text-center text-sm text-white" />
                                    </div>
                                    <div className="col-span-3">
                                        <input type="number" value={item.price} onChange={(e) => updateQuoteItem(item.id, 'price', parseFloat(e.target.value))} className="w-full bg-slate-800 border border-slate-600 rounded px-1 text-right text-sm text-white" placeholder="0.00" />
                                    </div>
                                    <div className="col-span-1 text-center">
                                         <button onClick={() => removeQuoteItem(item.id)} className="text-gray-500 hover:text-red-500"><i className="fa-solid fa-times"></i></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                     </div>
                 </div>

                 {/* Quote Preview */}
                 <div className="bg-white text-slate-900 p-8 rounded-sm shadow-2xl flex flex-col relative h-fit">
                    <div className="flex justify-between items-start mb-8 border-b-2 border-slate-800 pb-6">
                        <div>
                            <h1 className="text-3xl font-black uppercase text-slate-800">Estimate</h1>
                            <p className="text-slate-500 text-sm mt-1">#{Date.now().toString().slice(-6)}</p>
                        </div>
                        <div className="text-right">
                            <h2 className="font-bold text-lg">{quote.customerName || 'Customer Name'}</h2>
                            <p className="text-slate-500">{quote.vehicleInfo}</p>
                            <p className="text-slate-500 text-sm mt-1">{quote.date}</p>
                        </div>
                    </div>

                    <table className="w-full mb-8">
                        <thead>
                            <tr className="bg-slate-100 text-slate-600 uppercase text-xs tracking-wider">
                                <th className="text-left p-3 rounded-l">Description</th>
                                <th className="text-center p-3">Type</th>
                                <th className="text-center p-3">Qty/Hrs</th>
                                <th className="text-right p-3">Rate</th>
                                <th className="text-right p-3 rounded-r">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {quote.items.map(item => (
                                <tr key={item.id} className="border-b border-slate-100">
                                    <td className="p-3 font-medium">{item.description}</td>
                                    <td className="p-3 text-center text-xs uppercase text-slate-400">{item.type}</td>
                                    <td className="p-3 text-center">{item.qty}</td>
                                    <td className="p-3 text-right">${item.price.toFixed(2)}</td>
                                    <td className="p-3 text-right font-bold">${(item.qty * item.price).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="ml-auto w-1/2 space-y-2">
                        <div className="flex justify-between text-slate-500 text-sm">
                            <span>Subtotal</span>
                            <span>${totals.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-slate-500 text-sm">
                            <span>Tax ({quote.taxRate}%)</span>
                            <span>${totals.tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-xl text-slate-900 border-t border-slate-300 pt-2 mt-2">
                            <span>Total</span>
                            <span>${totals.total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="mt-12 text-center text-xs text-slate-400">
                        <p>Thank you for your business!</p>
                        <p>Estimates are valid for 30 days.</p>
                    </div>

                    <button onClick={() => window.print()} className="absolute top-4 right-4 print:hidden bg-electric-orange text-white px-4 py-2 rounded hover:bg-orange-600 shadow-lg font-bold">
                        <i className="fa-solid fa-print mr-2"></i> Print Estimate
                    </button>
                 </div>
            </div>
        )}
    </div>
  );
};

export default BuildersHub;