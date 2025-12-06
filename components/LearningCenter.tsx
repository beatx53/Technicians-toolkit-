
import React, { useState, useEffect } from 'react';
import { Course, UserCourseProgress } from '../types';
import ReactMarkdown from 'react-markdown';

// --- MOCK DATA FOR COURSES ---
const COURSES_DATA: Course[] = [
    {
        id: 'c_short_1',
        title: 'Multimeter Mastery',
        description: 'Learn the essentials of using a digital multimeter for automotive diagnostics. Check voltage, resistance, and continuity safely.',
        type: 'short',
        difficulty: 'Beginner',
        duration: '45 Min',
        image: 'https://placehold.co/600x400/1e293b/3b82f6?text=Multimeter+101',
        badgeIcon: 'fa-bolt',
        modules: [
            { id: 'm1', title: 'Introduction to DMM', durationMinutes: 10, content: 'A Digital Multimeter (DMM) is the most important tool in an electrical kit.\n\n### Key Settings:\n- **DC Voltage (V-):** Used for battery and sensor checks.\n- **Resistance (Ω):** Used to check wires and components.\n- **Continuity (Sound Wave):** Used to check for broken wires.' },
            { id: 'm2', title: 'Measuring Voltage', durationMinutes: 15, content: '### Steps:\n1. Plug black probe into **COM**.\n2. Plug red probe into **VΩmA**.\n3. Set dial to **20V DC** (for 12V cars).\n4. Connect Red to Positive, Black to Negative.\n\n*Tip: A fully charged battery should read 12.6V.*' },
            { id: 'm3', title: 'Checking Fuses', durationMinutes: 10, content: 'You can check a fuse using the **Continuity** setting.\n\n1. Remove fuse.\n2. Touch probes to both metal blades.\n3. **Beep** = Good Fuse.\n4. **No Beep** = Blown Fuse.' }
        ],
        quiz: [
            { id: 'q1', question: 'What setting is used to check a car battery?', options: ['AC Voltage', 'DC Voltage', 'Resistance', 'Amperage'], correctIndex: 1 },
            { id: 'q2', question: 'Where does the black probe go?', options: ['VΩmA Port', '10A Port', 'COM Port', 'Any Port'], correctIndex: 2 },
            { id: 'q3', question: 'A reading of "OL" on resistance mode means:', options: ['Open Loop (Broken Circuit)', 'Over Load (Too much power)', 'Okay Line', 'Zero Resistance'], correctIndex: 0 },
        ]
    },
    {
        id: 'c_long_1',
        title: 'Hybrid Safety & Systems',
        description: 'A comprehensive guide to working safely on Hybrid and EV high-voltage systems. Certification required for advanced roles.',
        type: 'long',
        difficulty: 'Advanced',
        duration: '4 Hours',
        image: 'https://placehold.co/600x400/1e293b/f97316?text=Hybrid+Safety',
        badgeIcon: 'fa-plug-circle-bolt',
        modules: [
            { id: 'm1', title: 'High Voltage Basics', durationMinutes: 45, content: 'Hybrid batteries range from 200V to 800V DC. This can be lethal.\n\n**Orange Cables** always indicate High Voltage lines. Never touch them without isolation procedure.' },
            { id: 'm2', title: 'PPE Requirements', durationMinutes: 30, content: '### Class 0 Gloves\nYou must wear certified Lineman gloves (Class 0, 1000V rated) with leather protectors.\n\nAlways check gloves for leaks by inflating them before use.' },
            { id: 'm3', title: 'Service Disconnect', durationMinutes: 60, content: 'Every hybrid has a "Service Plug" or "Disconnect Switch".\n\n1. Turn ignition OFF.\n2. Locate plug (usually near battery).\n3. Pull/Rotate plug to remove.\n4. **Wait 10 Minutes** for capacitors to discharge.' },
            { id: 'm4', title: 'Inverter Function', durationMinutes: 60, content: 'The Inverter converts DC battery power to AC for the electric motor-generators (MG1/MG2). It gets extremely hot and has its own cooling loop.' }
        ],
        quiz: [
            { id: 'q1', question: 'What color indicates high voltage cables?', options: ['Red', 'Yellow', 'Orange', 'Blue'], correctIndex: 2 },
            { id: 'q2', question: 'How long should you wait after pulling the service plug?', options: ['1 Minute', '5 Minutes', '10 Minutes', '1 Hour'], correctIndex: 2 },
            { id: 'q3', question: 'What class of gloves is required for <1000V work?', options: ['Class 0', 'Leather Gloves', 'Mechanic Gloves', 'Latex Gloves'], correctIndex: 0 },
            { id: 'q4', question: 'What does the Inverter do?', options: ['Charges the 12V battery only', 'Converts DC to AC', 'Cools the engine', 'Filters cabin air'], correctIndex: 1 },
            { id: 'q5', question: 'How do you check High Voltage gloves?', options: ['Wash them', 'Stretch them', 'Inflate and listen for leaks', 'Hold them to light'], correctIndex: 2 },
        ]
    }
];

const LearningCenter: React.FC = () => {
    // State
    const [activeView, setActiveView] = useState<'catalog' | 'player' | 'exam' | 'certificate'>('catalog');
    const [activeCourse, setActiveCourse] = useState<Course | null>(null);
    const [activeModuleIndex, setActiveModuleIndex] = useState(0);
    const [userProgress, setUserProgress] = useState<UserCourseProgress[]>([]);
    
    // Exam State
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [examResult, setExamResult] = useState<{ score: number, passed: boolean } | null>(null);
    const [generatedCert, setGeneratedCert] = useState<{ date: string, id: string } | null>(null);

    // Load Progress
    useEffect(() => {
        const saved = localStorage.getItem('tech_toolkit_learning');
        if (saved) setUserProgress(JSON.parse(saved));
    }, []);

    const saveProgress = (newProg: UserCourseProgress[]) => {
        setUserProgress(newProg);
        localStorage.setItem('tech_toolkit_learning', JSON.stringify(newProg));
    };

    const getCourseProgress = (courseId: string) => {
        return userProgress.find(p => p.courseId === courseId) || { courseId, completedModules: [], isCompleted: false };
    };

    const startCourse = (course: Course) => {
        setActiveCourse(course);
        setActiveModuleIndex(0);
        setActiveView('player');
    };

    const completeModule = () => {
        if (!activeCourse) return;
        
        const currentModuleId = activeCourse.modules[activeModuleIndex].id;
        const prog = getCourseProgress(activeCourse.id);
        
        if (!prog.completedModules.includes(currentModuleId)) {
            const updatedProg = { ...prog, completedModules: [...prog.completedModules, currentModuleId] };
            const allProg = userProgress.filter(p => p.courseId !== activeCourse.id);
            saveProgress([...allProg, updatedProg]);
        }

        if (activeModuleIndex < activeCourse.modules.length - 1) {
            setActiveModuleIndex(activeModuleIndex + 1);
        } else {
            // Course Content Done - Prompt for Exam
            if (confirm("You have completed all modules. Ready for the Final Exam?")) {
                startExam();
            }
        }
    };

    const startExam = () => {
        setAnswers({});
        setExamResult(null);
        setActiveView('exam');
    };

    const submitExam = () => {
        if (!activeCourse) return;

        let correct = 0;
        activeCourse.quiz.forEach(q => {
            if (answers[q.id] === q.correctIndex) correct++;
        });

        const score = Math.round((correct / activeCourse.quiz.length) * 100);
        const passed = score >= 70;

        setExamResult({ score, passed });

        if (passed) {
            // Save completion
            const prog = getCourseProgress(activeCourse.id);
            const certId = `CERT-${Date.now().toString().slice(-6)}`;
            const updatedProg = { 
                ...prog, 
                isCompleted: true, 
                examScore: score, 
                certificateId: certId,
                dateCompleted: new Date().toLocaleDateString()
            };
            const allProg = userProgress.filter(p => p.courseId !== activeCourse.id);
            saveProgress([...allProg, updatedProg]);
            
            setGeneratedCert({
                date: new Date().toLocaleDateString(),
                id: certId
            });
        }
    };

    // --- RENDER VIEWS ---

    const renderCatalog = () => (
        <div className="animate-fade-in space-y-8">
            <div className="text-center py-8">
                <h2 className="text-3xl font-black text-white mb-2">Technical Academy</h2>
                <p className="text-gray-400">Upgrade your skills. Earn certificates. Level up your career.</p>
            </div>

            {/* Short Courses */}
            <div>
                <h3 className="text-xl font-bold text-electric-blue mb-4 flex items-center">
                    <i className="fa-solid fa-bolt mr-2"></i> Quick Skills (Short Courses)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {COURSES_DATA.filter(c => c.type === 'short').map(course => renderCourseCard(course))}
                </div>
            </div>

            {/* Long Courses */}
            <div>
                <h3 className="text-xl font-bold text-electric-orange mb-4 flex items-center">
                    <i className="fa-solid fa-book-open mr-2"></i> Master Classes (Deep Dives)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {COURSES_DATA.filter(c => c.type === 'long').map(course => renderCourseCard(course))}
                </div>
            </div>
        </div>
    );

    const renderCourseCard = (course: Course) => {
        const progress = getCourseProgress(course.id);
        const percent = Math.round((progress.completedModules.length / course.modules.length) * 100);

        return (
            <div key={course.id} className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden hover:border-slate-500 transition-all group flex flex-col h-full">
                <div className="h-40 overflow-hidden relative">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white">
                        {course.duration}
                    </div>
                    {progress.isCompleted && (
                        <div className="absolute inset-0 bg-green-900/60 flex items-center justify-center backdrop-blur-sm">
                            <div className="text-center">
                                <i className="fa-solid fa-medal text-4xl text-yellow-400 mb-2 drop-shadow-lg"></i>
                                <p className="font-bold text-white uppercase tracking-wider text-sm">Certified</p>
                            </div>
                        </div>
                    )}
                </div>
                <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${course.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {course.difficulty}
                        </span>
                    </div>
                    <h4 className="font-bold text-white text-lg mb-2">{course.title}</h4>
                    <p className="text-gray-400 text-sm mb-4 flex-1">{course.description}</p>
                    
                    {progress.isCompleted ? (
                         <button 
                            onClick={() => { setActiveCourse(course); setGeneratedCert({ date: progress.dateCompleted || '', id: progress.certificateId || '' }); setActiveView('certificate'); }}
                            className="w-full py-2 border border-yellow-500 text-yellow-500 rounded font-bold hover:bg-yellow-500 hover:text-black transition-colors"
                        >
                            View Certificate
                        </button>
                    ) : (
                        <div>
                            {percent > 0 && (
                                <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3">
                                    <div className="bg-electric-blue h-1.5 rounded-full" style={{ width: `${percent}%` }}></div>
                                </div>
                            )}
                            <button 
                                onClick={() => startCourse(course)}
                                className="w-full py-2 bg-slate-800 hover:bg-electric-blue text-white rounded font-bold transition-colors"
                            >
                                {percent > 0 ? 'Continue Learning' : 'Start Course'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const renderPlayer = () => {
        if (!activeCourse) return null;
        const module = activeCourse.modules[activeModuleIndex];

        return (
            <div className="h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-6 animate-fade-in">
                {/* Sidebar */}
                <div className="w-full lg:w-80 bg-slate-900 border border-slate-700 rounded-xl overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-slate-700 bg-slate-800">
                        <button onClick={() => setActiveView('catalog')} className="text-xs text-gray-400 hover:text-white mb-2 block">
                            <i className="fa-solid fa-arrow-left mr-1"></i> Back to Catalog
                        </button>
                        <h3 className="font-bold text-white">{activeCourse.title}</h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-1">
                        {activeCourse.modules.map((m, idx) => {
                            const isDone = getCourseProgress(activeCourse.id).completedModules.includes(m.id);
                            return (
                                <button
                                    key={m.id}
                                    onClick={() => setActiveModuleIndex(idx)}
                                    className={`w-full text-left p-3 rounded-lg text-sm flex items-center justify-between ${idx === activeModuleIndex ? 'bg-electric-blue text-white' : 'text-gray-400 hover:bg-slate-800'}`}
                                >
                                    <div className="flex items-center">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 ${idx === activeModuleIndex ? 'bg-white text-blue-600' : 'bg-slate-800 border border-slate-600'}`}>
                                            {idx + 1}
                                        </div>
                                        <span className="truncate w-32 md:w-40">{m.title}</span>
                                    </div>
                                    {isDone && <i className="fa-solid fa-check text-green-400 text-xs"></i>}
                                </button>
                            );
                        })}
                        <div className="pt-4 mt-4 border-t border-slate-700 px-2">
                            <button 
                                disabled={activeCourse.modules.some(m => !getCourseProgress(activeCourse.id).completedModules.includes(m.id))}
                                onClick={startExam}
                                className="w-full py-2 bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-bold rounded disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                                <i className="fa-solid fa-pen-to-square mr-2"></i> Take Final Exam
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-slate-900 border border-slate-700 rounded-xl p-8 overflow-y-auto flex flex-col">
                    <div className="mb-6 pb-6 border-b border-slate-700">
                        <span className="text-electric-blue text-sm font-bold uppercase tracking-wider">Module {activeModuleIndex + 1}</span>
                        <h2 className="text-3xl font-black text-white mt-1">{module.title}</h2>
                        <div className="flex items-center text-gray-400 text-sm mt-2">
                            <i className="fa-regular fa-clock mr-2"></i> {module.durationMinutes} Minutes
                        </div>
                    </div>
                    
                    <div className="prose prose-invert max-w-none flex-1">
                        <ReactMarkdown>{module.content}</ReactMarkdown>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-700 flex justify-between">
                        <button 
                            disabled={activeModuleIndex === 0}
                            onClick={() => setActiveModuleIndex(activeModuleIndex - 1)}
                            className="px-6 py-2 rounded border border-slate-600 text-gray-300 hover:bg-slate-800 disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <button 
                            onClick={completeModule}
                            className="px-6 py-2 rounded bg-electric-blue text-white font-bold hover:bg-blue-600 shadow-lg"
                        >
                            {activeModuleIndex === activeCourse.modules.length - 1 ? 'Finish & Review' : 'Next Module'}
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const renderExam = () => {
        if (!activeCourse) return null;

        if (examResult) {
            return (
                <div className="max-w-xl mx-auto py-12 text-center animate-fade-in">
                    <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center mb-6 shadow-2xl ${examResult.passed ? 'bg-green-500' : 'bg-red-500'}`}>
                        <i className={`fa-solid ${examResult.passed ? 'fa-trophy' : 'fa-xmark'} text-4xl text-white`}></i>
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">{examResult.passed ? 'Congratulations!' : 'Exam Failed'}</h2>
                    <p className="text-gray-400 mb-6">You scored <span className={`font-bold text-xl ${examResult.passed ? 'text-green-400' : 'text-red-400'}`}>{examResult.score}%</span></p>
                    
                    {examResult.passed ? (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-300">You have earned the badge and certificate for this course.</p>
                            <button 
                                onClick={() => setActiveView('certificate')}
                                className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full shadow-lg transition-transform hover:scale-105"
                            >
                                View Certificate
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-300">You need 70% to pass. Review the modules and try again.</p>
                            <button 
                                onClick={() => setActiveView('player')}
                                className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-full"
                            >
                                Return to Study
                            </button>
                            <button 
                                onClick={startExam}
                                className="px-8 py-3 border border-slate-500 text-gray-300 font-bold rounded-full hover:bg-slate-800 ml-2"
                            >
                                Retry Exam
                            </button>
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div className="max-w-2xl mx-auto py-8 animate-fade-in">
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-8 shadow-2xl">
                    <div className="border-b border-slate-700 pb-6 mb-6 flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-white">Final Exam: {activeCourse.title}</h2>
                        <span className="bg-slate-800 px-3 py-1 rounded text-sm text-gray-400">
                             Question {Object.keys(answers).length} / {activeCourse.quiz.length}
                        </span>
                    </div>

                    <div className="space-y-8">
                        {activeCourse.quiz.map((q, qIdx) => (
                            <div key={q.id} className="space-y-3">
                                <p className="font-bold text-lg text-white"><span className="text-electric-blue mr-2">{qIdx + 1}.</span> {q.question}</p>
                                <div className="space-y-2 pl-6">
                                    {q.options.map((opt, oIdx) => (
                                        <label key={oIdx} className={`flex items-center p-3 rounded cursor-pointer border transition-all ${answers[q.id] === oIdx ? 'bg-electric-blue/20 border-electric-blue' : 'bg-slate-800 border-slate-700 hover:border-slate-500'}`}>
                                            <input 
                                                type="radio" 
                                                name={q.id} 
                                                value={oIdx} 
                                                checked={answers[q.id] === oIdx}
                                                onChange={() => setAnswers({...answers, [q.id]: oIdx})}
                                                className="hidden"
                                            />
                                            <div className={`w-4 h-4 rounded-full border mr-3 flex items-center justify-center ${answers[q.id] === oIdx ? 'border-electric-blue' : 'border-gray-500'}`}>
                                                {answers[q.id] === oIdx && <div className="w-2 h-2 rounded-full bg-electric-blue"></div>}
                                            </div>
                                            <span className={answers[q.id] === oIdx ? 'text-white' : 'text-gray-400'}>{opt}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end">
                        <button 
                            onClick={submitExam}
                            disabled={Object.keys(answers).length !== activeCourse.quiz.length}
                            className="px-8 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            Submit Exam
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const renderCertificate = () => {
        if (!activeCourse || !generatedCert) return null;

        return (
            <div className="flex flex-col items-center py-8 animate-fade-in">
                <button onClick={() => setActiveView('catalog')} className="mb-6 text-gray-400 hover:text-white flex items-center">
                    <i className="fa-solid fa-arrow-left mr-2"></i> Back to Courses
                </button>

                {/* Certificate Container */}
                <div className="bg-white text-black p-1 m-4 max-w-4xl w-full shadow-[0_0_50px_rgba(255,215,0,0.2)]">
                    <div className="border-[10px] border-double border-slate-800 p-10 h-full relative flex flex-col items-center justify-center text-center bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
                        
                        {/* Decorative Corners */}
                        <div className="absolute top-4 left-4 text-4xl text-yellow-600"><i className="fa-brands fa-galactic-senate"></i></div>
                        <div className="absolute top-4 right-4 text-4xl text-yellow-600"><i className="fa-brands fa-galactic-senate"></i></div>
                        <div className="absolute bottom-4 left-4 text-4xl text-yellow-600"><i className="fa-brands fa-galactic-senate"></i></div>
                        <div className="absolute bottom-4 right-4 text-4xl text-yellow-600"><i className="fa-brands fa-galactic-senate"></i></div>

                        <h1 className="text-5xl font-serif font-black uppercase tracking-widest text-slate-900 mb-2">Certificate</h1>
                        <h2 className="text-2xl font-serif text-slate-600 uppercase tracking-widest mb-8">Of Completion</h2>

                        <p className="text-lg text-slate-500 font-serif italic mb-4">This certifies that</p>
                        <h3 className="text-4xl font-black font-mono border-b-2 border-slate-800 pb-2 px-10 mb-6 min-w-[300px]">Student Technician</h3>

                        <p className="text-lg text-slate-500 font-serif italic mb-4">Has successfully completed the course</p>
                        <h3 className="text-3xl font-bold text-blue-900 mb-8 max-w-2xl">{activeCourse.title}</h3>

                        <div className="flex justify-between items-end w-full max-w-2xl mt-12">
                            <div className="text-center">
                                <p className="font-bold text-slate-800">{generatedCert.date}</p>
                                <div className="h-px w-40 bg-slate-800 mt-1"></div>
                                <p className="text-xs font-serif uppercase mt-2 text-slate-500">Date Issued</p>
                            </div>

                            <div className="w-24 h-24 rounded-full bg-yellow-500 flex items-center justify-center text-white border-4 border-yellow-600 shadow-lg relative top-4">
                                <i className={`fa-solid ${activeCourse.badgeIcon} text-4xl`}></i>
                            </div>

                            <div className="text-center">
                                <p className="font-bold text-slate-800 font-signature text-2xl">TechToolkit AI</p>
                                <div className="h-px w-40 bg-slate-800 mt-1"></div>
                                <p className="text-xs font-serif uppercase mt-2 text-slate-500">Instructor</p>
                            </div>
                        </div>
                        
                        <p className="absolute bottom-2 text-[10px] text-slate-400 font-mono">ID: {generatedCert.id}</p>
                    </div>
                </div>

                <button onClick={() => window.print()} className="mt-6 px-6 py-2 bg-slate-800 text-white rounded hover:bg-slate-700 border border-slate-600">
                    <i className="fa-solid fa-print mr-2"></i> Print / Save PDF
                </button>
            </div>
        );
    };

    return (
        <div className="min-h-screen">
            {activeView === 'catalog' && renderCatalog()}
            {activeView === 'player' && renderPlayer()}
            {activeView === 'exam' && renderExam()}
            {activeView === 'certificate' && renderCertificate()}
        </div>
    );
};

export default LearningCenter;
