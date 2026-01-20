import React, { useState } from 'react';
import { IntakeForm } from './components/IntakeForm';
import { Dashboard } from './components/Dashboard';
import { CaseData } from './types';
import { Briefcase, LayoutDashboard, FileText, ChevronRight, Clock } from 'lucide-react';

const App = () => {
  const [view, setView] = useState<'client' | 'lawyer'>('client');
  const [cases, setCases] = useState<CaseData[]>([]);

  // Demo helper: Auto-switch view on submission
  const handleCaseSubmit = (newCase: CaseData) => {
    setCases(prev => [newCase, ...prev]);
    // Simulate a brief delay then switch to show the magic
    setTimeout(() => {
      setView('lawyer');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col">
      {/* Navigation / Demo Control Bar */}
      <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-indigo-500 p-1.5 rounded">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg tracking-tight">LexStream</span>
            </div>
            
            <div className="flex space-x-1 bg-slate-800 p-1 rounded-lg">
                <button 
                    onClick={() => setView('client')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${view === 'client' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                    <FileText className="w-4 h-4" />
                    <span>Client View</span>
                </button>
                <button 
                    onClick={() => setView('lawyer')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${view === 'lawyer' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Lawyer Dashboard</span>
                    {cases.length > 0 && <span className="bg-indigo-400 text-slate-900 text-xs font-bold px-1.5 py-0.5 rounded-full ml-1">{cases.length}</span>}
                </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Context Header */}
        <div className="mb-6 flex items-center justify-between">
            <div>
                <h1 className="text-2xl font-bold text-slate-900">
                    {view === 'client' ? 'Public Intake Portal' : 'Partner Overview'}
                </h1>
                <p className="text-slate-500">
                    {view === 'client' ? 'What your prospective clients see.' : 'Real-time AI triage and automation.'}
                </p>
            </div>
            
            {view === 'client' && (
                <div className="hidden md:flex items-center text-sm text-slate-400 bg-white px-3 py-2 rounded-md border border-gray-200 shadow-sm">
                    <span className="mr-2">💡 Demo Tip:</span>
                    Try submitting a case with "High" urgency but a trivial description.
                </div>
            )}
        </div>

        {view === 'client' ? (
            <div className="animate-fadeIn">
                <IntakeForm onSubmit={handleCaseSubmit} />
            </div>
        ) : (
            <div className="animate-fadeIn">
                <Dashboard cases={cases} />
                
                {/* Sales Logic / Value Prop Section */}
                {cases.length > 0 && (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-start space-x-3">
                            <div className="bg-indigo-100 p-2 rounded-md text-indigo-600">
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-800 text-sm">Time Saved</h4>
                                <p className="text-slate-500 text-xs mt-1">Est. 15 mins of manual intake & triage saved per submission.</p>
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-start space-x-3">
                            <div className="bg-green-100 p-2 rounded-md text-green-600">
                                <Briefcase className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-800 text-sm">Instant Classification</h4>
                                <p className="text-slate-500 text-xs mt-1">Cases are auto-routed to the correct department instantly.</p>
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex items-start space-x-3">
                            <div className="bg-blue-100 p-2 rounded-md text-blue-600">
                                <LayoutDashboard className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-800 text-sm">Standardized Output</h4>
                                <p className="text-slate-500 text-xs mt-1">Every partner sees a consistent, professional summary.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        )}
      </main>

      <footer className="bg-slate-50 border-t border-gray-200 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center text-xs text-slate-500">
            <p>© 2024 LexStream Demo. Internal Use Only.</p>
            <div className="flex space-x-4">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;