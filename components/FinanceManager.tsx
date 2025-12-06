
import React, { useState, useEffect, useMemo } from 'react';
import { Transaction } from '../types';

const FinanceManager: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [category, setCategory] = useState('Repair');

  // Reporting State
  const [activeTab, setActiveTab] = useState<'overview' | 'reports'>('overview');
  const [reportPeriod, setReportPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  useEffect(() => {
    const saved = localStorage.getItem('tech_toolkit_finance');
    if (saved) setTransactions(JSON.parse(saved));
  }, []);

  const updateStorage = (data: Transaction[]) => {
    setTransactions(data);
    localStorage.setItem('tech_toolkit_finance', JSON.stringify(data));
  };

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const newVal: Transaction = {
      id: Date.now().toString(),
      description: desc,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toISOString()
    };
    updateStorage([newVal, ...transactions]);
    setDesc('');
    setAmount('');
  };

  const deleteTransaction = (id: string) => {
    updateStorage(transactions.filter(t => t.id !== id));
  };

  // --- Calculations ---

  // All Time Totals (for Dashboard)
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalIncome - totalExpense;

  // Report Data Logic
  const availableYears = useMemo(() => {
      const years = new Set<number>(transactions.map(t => new Date(t.date).getFullYear()));
      years.add(new Date().getFullYear());
      return Array.from(years).sort((a: number, b: number) => b - a);
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
      return transactions.filter(t => {
          const d = new Date(t.date);
          const yearMatch = d.getFullYear() === selectedYear;
          if (reportPeriod === 'yearly') return yearMatch;
          return yearMatch && d.getMonth() === selectedMonth;
      });
  }, [transactions, selectedYear, selectedMonth, reportPeriod]);

  const reportData = useMemo(() => {
      const income = filteredTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
      const expense = filteredTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
      
      // Category Breakdown (Expenses only)
      const catMap: Record<string, number> = {};
      filteredTransactions.filter(t => t.type === 'expense').forEach(t => {
          catMap[t.category] = (catMap[t.category] || 0) + t.amount;
      });
      const categories = Object.entries(catMap)
          .map(([name, val]) => ({ name, value: val }))
          .sort((a, b) => b.value - a.value);

      // Monthly Breakdown (for Yearly Chart)
      const monthlyData = Array(12).fill(0).map((_, idx) => ({
          month: new Date(0, idx).toLocaleString('default', { month: 'short' }),
          income: 0,
          expense: 0
      }));

      if (reportPeriod === 'yearly') {
          filteredTransactions.forEach(t => {
              const m = new Date(t.date).getMonth();
              if (t.type === 'income') monthlyData[m].income += t.amount;
              else monthlyData[m].expense += t.amount;
          });
      }

      return { income, expense, profit: income - expense, categories, monthlyData };
  }, [filteredTransactions, reportPeriod]);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  // Chart Helpers
  const maxChartValue = Math.max(...reportData.monthlyData.map(d => Math.max(d.income, d.expense))) || 1;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-bold text-white">Finance Manager</h2>
          <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
                <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'overview' ? 'bg-electric-blue text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                    <i className="fa-solid fa-list mr-2"></i> Transactions
                </button>
                <button
                    onClick={() => setActiveTab('reports')}
                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'reports' ? 'bg-electric-orange text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                    <i className="fa-solid fa-chart-pie mr-2"></i> Reports
                </button>
            </div>
      </div>

      {activeTab === 'overview' ? (
        <>
            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl shadow-lg relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <i className="fa-solid fa-wallet text-6xl text-green-500"></i>
                    </div>
                    <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Total Revenue</h3>
                    <p className="text-3xl font-mono font-bold text-green-400">${totalIncome.toFixed(2)}</p>
                </div>
                <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl shadow-lg relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <i className="fa-solid fa-money-bill-transfer text-6xl text-red-500"></i>
                    </div>
                    <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Total Expenses</h3>
                    <p className="text-3xl font-mono font-bold text-red-400">${totalExpense.toFixed(2)}</p>
                </div>
                <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl shadow-lg relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <i className="fa-solid fa-piggy-bank text-6xl text-electric-blue"></i>
                    </div>
                    <h3 className="text-gray-400 font-bold uppercase text-xs mb-1">Net Profit</h3>
                    <p className={`text-3xl font-mono font-bold ${netProfit >= 0 ? 'text-electric-blue' : 'text-red-500'}`}>
                        ${netProfit.toFixed(2)}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Input Form */}
                <div className="lg:col-span-1 bg-slate-800/50 border border-slate-700 rounded-xl p-6 h-fit">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                        <i className="fa-solid fa-circle-plus mr-2 text-electric-orange"></i> New Transaction
                    </h3>
                    <form onSubmit={addTransaction} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Type</label>
                            <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                                <button
                                    type="button"
                                    onClick={() => setType('income')}
                                    className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${type === 'income' ? 'bg-green-600 text-white' : 'text-gray-400 hover:text-white'}`}
                                >
                                    Income
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setType('expense')}
                                    className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${type === 'expense' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'}`}
                                >
                                    Expense
                                </button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Description</label>
                            <input 
                                required
                                type="text"
                                value={desc}
                                onChange={(e) => setDesc(e.target.value)}
                                placeholder="e.g. Oil Change - Civic"
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-electric-blue focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Amount ($)</label>
                            <input 
                                required
                                type="number"
                                min="0"
                                step="0.01"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-electric-blue focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Category</label>
                            <select 
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg py-2.5 px-3 text-white focus:border-electric-blue focus:outline-none"
                            >
                                <option>Repair Service</option>
                                <option>Parts Purchase</option>
                                <option>Tools</option>
                                <option>Rent/Utilities</option>
                                <option>Salary</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <button type="submit" className="w-full bg-electric-blue hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-colors shadow-lg">
                            Add Transaction
                        </button>
                    </form>
                </div>

                {/* Transaction List */}
                <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-6 min-h-[500px]">
                    <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                    {transactions.length === 0 ? (
                        <div className="text-center py-10 text-gray-500">
                            <i className="fa-solid fa-receipt text-4xl mb-3 opacity-30"></i>
                            <p>No transactions recorded yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {transactions.map(t => (
                                <div key={t.id} className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex justify-between items-center hover:border-slate-500 transition-colors group">
                                    <div className="flex items-center">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${t.type === 'income' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                                            <i className={`fa-solid ${t.type === 'income' ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'}`}></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-200">{t.description}</h4>
                                            <div className="text-xs text-gray-500 flex space-x-2">
                                                <span>{new Date(t.date).toLocaleDateString()}</span>
                                                <span>•</span>
                                                <span>{t.category}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <span className={`font-mono font-bold mr-4 ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                                            {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                                        </span>
                                        <button onClick={() => deleteTransaction(t.id)} className="text-slate-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
      ) : (
        <div className="animate-fade-in space-y-8">
            {/* Reports Controls */}
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-wrap gap-4 items-center">
                 <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                    <button
                        onClick={() => setReportPeriod('monthly')}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${reportPeriod === 'monthly' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setReportPeriod('yearly')}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${reportPeriod === 'yearly' ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        Yearly
                    </button>
                </div>

                <div className="flex gap-2">
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                        className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg p-2 focus:border-indigo-500 focus:outline-none"
                    >
                        {availableYears.map(year => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>

                    {reportPeriod === 'monthly' && (
                        <select
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                            className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg p-2 focus:border-indigo-500 focus:outline-none"
                        >
                            {monthNames.map((m, idx) => (
                                <option key={idx} value={idx}>{m}</option>
                            ))}
                        </select>
                    )}
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                 <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                     <p className="text-gray-400 text-xs font-bold uppercase mb-1">Period Income</p>
                     <p className="text-2xl font-mono font-bold text-green-400">+${reportData.income.toFixed(2)}</p>
                 </div>
                 <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                     <p className="text-gray-400 text-xs font-bold uppercase mb-1">Period Expense</p>
                     <p className="text-2xl font-mono font-bold text-red-400">-${reportData.expense.toFixed(2)}</p>
                 </div>
                 <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                     <p className="text-gray-400 text-xs font-bold uppercase mb-1">Period Net</p>
                     <p className={`text-2xl font-mono font-bold ${reportData.profit >= 0 ? 'text-electric-blue' : 'text-red-500'}`}>
                         ${reportData.profit.toFixed(2)}
                     </p>
                 </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Main Visualization */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-white mb-6">
                        {reportPeriod === 'yearly' ? `${selectedYear} Overview` : `${monthNames[selectedMonth]} ${selectedYear} Breakdown`}
                    </h3>
                    
                    {reportPeriod === 'yearly' ? (
                        // Yearly Bar Chart (SVG)
                        <div className="w-full h-64 relative">
                            {maxChartValue > 1 ? (
                                <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
                                    {/* Grid Lines */}
                                    <line x1="0" y1="0" x2="100" y2="0" stroke="#334155" strokeWidth="0.5" strokeDasharray="2" />
                                    <line x1="0" y1="25" x2="100" y2="25" stroke="#334155" strokeWidth="0.5" strokeDasharray="2" />
                                    <line x1="0" y1="50" x2="100" y2="50" stroke="#334155" strokeWidth="0.5" />

                                    {reportData.monthlyData.map((d, i) => {
                                        const barWidth = 2.5;
                                        const gap = 100 / 12;
                                        const xPos = (i * gap) + 1;
                                        const incomeH = (d.income / maxChartValue) * 50;
                                        const expenseH = (d.expense / maxChartValue) * 50;
                                        
                                        return (
                                            <g key={i}>
                                                {/* Income Bar */}
                                                <rect x={xPos} y={50 - incomeH} width={barWidth} height={incomeH} fill="#22c55e" rx="0.5" />
                                                {/* Expense Bar */}
                                                <rect x={xPos + barWidth + 0.5} y={50 - expenseH} width={barWidth} height={expenseH} fill="#ef4444" rx="0.5" />
                                                {/* Label */}
                                                <text x={xPos + barWidth} y="55" fontSize="3" fill="#94a3b8" textAnchor="middle">{d.month[0]}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500 text-sm">No data available for chart</div>
                            )}
                        </div>
                    ) : (
                         // Monthly Comparison Bar
                         <div className="flex flex-col justify-center h-64">
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-300">Total Income</span>
                                        <span className="text-green-400 font-mono">${reportData.income.toFixed(2)}</span>
                                    </div>
                                    <div className="w-full bg-slate-900 rounded-full h-4 overflow-hidden">
                                        <div className="bg-green-500 h-full rounded-full transition-all duration-1000" style={{ width: `${(reportData.income / (reportData.income + reportData.expense || 1)) * 100}%` }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="text-gray-300">Total Expense</span>
                                        <span className="text-red-400 font-mono">${reportData.expense.toFixed(2)}</span>
                                    </div>
                                    <div className="w-full bg-slate-900 rounded-full h-4 overflow-hidden">
                                        <div className="bg-red-500 h-full rounded-full transition-all duration-1000" style={{ width: `${(reportData.expense / (reportData.income + reportData.expense || 1)) * 100}%` }}></div>
                                    </div>
                                </div>
                            </div>
                         </div>
                    )}
                    
                    {reportPeriod === 'yearly' && (
                        <div className="flex justify-center mt-4 space-x-4">
                            <div className="flex items-center text-xs text-gray-400"><span className="w-3 h-3 bg-green-500 rounded-sm mr-2"></span> Income</div>
                            <div className="flex items-center text-xs text-gray-400"><span className="w-3 h-3 bg-red-500 rounded-sm mr-2"></span> Expense</div>
                        </div>
                    )}
                </div>

                {/* Expense Categories */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-white mb-6">Expense Categories</h3>
                    {reportData.categories.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                             <i className="fa-solid fa-tags text-3xl mb-3 opacity-30"></i>
                             <p className="text-sm">No expenses recorded for this period.</p>
                        </div>
                    ) : (
                        <div className="space-y-4 max-h-64 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-600">
                            {reportData.categories.map((cat, idx) => {
                                const percentage = ((cat.value / reportData.expense) * 100).toFixed(1);
                                return (
                                    <div key={idx}>
                                        <div className="flex justify-between items-center mb-1 text-sm">
                                            <span className="text-gray-300">{cat.name}</span>
                                            <span className="text-gray-400 text-xs">{percentage}% (${cat.value.toFixed(2)})</span>
                                        </div>
                                        <div className="w-full bg-slate-900 rounded-full h-2">
                                            <div 
                                                className="bg-electric-blue h-2 rounded-full" 
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

            </div>
        </div>
      )}
    </div>
  );
};

export default FinanceManager;
