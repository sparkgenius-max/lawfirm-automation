import React, { useState } from 'react';
import { CaseData, CasePriority } from '../types';
import { AlertCircle, Clock, CheckCircle2, Search, ChevronDown, ChevronUp, Mail } from 'lucide-react';

interface DashboardProps {
  cases: CaseData[];
}

const PriorityBadge: React.FC<{ priority?: CasePriority }> = ({ priority }) => {
  switch (priority) {
    case CasePriority.CRITICAL:
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">Critical</span>;
    case CasePriority.HIGH:
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 border border-orange-200">High</span>;
    case CasePriority.MEDIUM:
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">Medium</span>;
    case CasePriority.LOW:
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">Low</span>;
    default:
      return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Unknown</span>;
  }
};

export const Dashboard: React.FC<DashboardProps> = ({ cases }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const sortedCases = [...cases].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Dashboard Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-slate-50 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Incoming Matters</h2>
          <p className="text-sm text-slate-500">Real-time intake queue</p>
        </div>
        <div className="flex space-x-4">
           <div className="flex items-center space-x-1 text-sm text-slate-600 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>System Operational</span>
           </div>
        </div>
      </div>

      {/* Filter / Search Bar Placeholder */}
      <div className="px-6 py-3 border-b border-gray-100 bg-white flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search clients or case details..." 
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white text-slate-900 placeholder-gray-400"
          />
        </div>
        <div className="text-sm text-slate-500">
            {cases.length} active inquiries
        </div>
      </div>

      {cases.length === 0 ? (
        <div className="p-12 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
            <CheckCircle2 className="w-6 h-6 text-gray-400" />
          </div>
          <h3 className="text-slate-900 font-medium">No pending inquiries</h3>
          <p className="text-slate-500 text-sm mt-1">New client submissions will appear here instantly.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-xs uppercase font-medium text-slate-500">
              <tr>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Client</th>
                <th className="px-6 py-3">Category (AI)</th>
                <th className="px-6 py-3">Summary</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedCases.map((c) => (
                <React.Fragment key={c.id}>
                  <tr 
                    onClick={() => toggleExpand(c.id)}
                    className={`hover:bg-slate-50 cursor-pointer transition-colors ${expandedId === c.id ? 'bg-slate-50' : ''}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <PriorityBadge priority={c.aiPriority} />
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {c.clientName}
                      <div className="text-xs text-slate-400 font-normal">{c.state}</div>
                    </td>
                    <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs ${c.selectedCaseType !== c.aiCategory ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' : 'text-slate-600'}`}>
                            {c.aiCategory}
                        </span>
                    </td>
                    <td className="px-6 py-4 max-w-xs truncate">
                      {c.aiSummary}
                    </td>
                    <td className="px-6 py-4 text-right">
                        {expandedId === c.id ? <ChevronUp className="w-4 h-4 inline" /> : <ChevronDown className="w-4 h-4 inline" />}
                    </td>
                  </tr>
                  
                  {/* Expanded Detail View */}
                  {expandedId === c.id && (
                    <tr>
                      <td colSpan={5} className="px-6 py-4 bg-slate-50 border-t border-gray-100">
                        <div className="grid grid-cols-3 gap-6">
                            <div className="col-span-2 space-y-4">
                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">AI Analysis & Reasoning</h4>
                                    <p className="text-sm text-slate-700 bg-white p-3 rounded border border-gray-200 leading-relaxed">
                                        {c.aiAnalysis}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Original Client Description</h4>
                                    <p className="text-sm text-slate-600 italic">"{c.description}"</p>
                                </div>
                            </div>
                            <div className="bg-white p-4 rounded border border-gray-200 space-y-3">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide border-b border-gray-100 pb-2">Automated Actions Taken</h4>
                                <div className="flex items-start space-x-2 text-sm text-slate-600">
                                    <Mail className="w-4 h-4 text-green-500 mt-0.5" />
                                    <span>Acknowledgement sent to <strong>{c.email}</strong></span>
                                </div>
                                <div className="flex items-start space-x-2 text-sm text-slate-600">
                                    <AlertCircle className="w-4 h-4 text-blue-500 mt-0.5" />
                                    <span>Partner notification sent (Priority: {c.aiPriority})</span>
                                </div>
                                <div className="flex items-start space-x-2 text-sm text-slate-600">
                                    <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
                                    <span>Pending review since {new Date(c.timestamp).toLocaleTimeString()}</span>
                                </div>
                                
                                <button className="w-full mt-4 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 py-2 px-4 rounded text-sm font-medium transition-colors">
                                    Open Case File
                                </button>
                            </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};