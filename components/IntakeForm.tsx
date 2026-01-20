import React, { useState } from 'react';
import { Loader2, Send, CheckCircle } from 'lucide-react';
import { analyzeCase } from '../services/ai';
import { CaseData } from '../types';

interface IntakeFormProps {
  onSubmit: (newCase: CaseData) => void;
}

const CASE_TYPES = [
  "Personal Injury",
  "Family Law / Divorce",
  "Criminal Defense",
  "Real Estate",
  "Corporate / Business",
  "Employment Law",
  "Other"
];

const URGENCIES = [
  "Low - Just inquiring",
  "Medium - Need advice soon",
  "High - Approaching deadline/Court date",
  "Critical - Immediate emergency"
];

export const IntakeForm: React.FC<IntakeFormProps> = ({ onSubmit }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    caseType: CASE_TYPES[0],
    description: '',
    state: '',
    urgency: URGENCIES[0]
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. AI Processing Layer (The "Secret Sauce")
      const analysis = await analyzeCase(
        formData.description,
        formData.caseType,
        formData.urgency,
        formData.state
      );

      // 2. Construct final data object
      const newCase: CaseData = {
        id: Math.random().toString(36).substr(2, 9),
        clientName: formData.name,
        email: formData.email,
        selectedCaseType: formData.caseType,
        description: formData.description,
        state: formData.state,
        clientUrgency: formData.urgency,
        timestamp: Date.now(),
        aiSummary: analysis.summary,
        aiPriority: analysis.priority,
        aiCategory: analysis.category,
        aiAnalysis: analysis.analysis
      };

      // 3. Handoff to main app state
      onSubmit(newCase);
      setSubmitted(true);
      
    } catch (err) {
      console.error(err);
      alert("Something went wrong with the submission. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center py-16">
        <div className="flex justify-center mb-4">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>
        <h2 className="text-2xl font-semibold text-slate-800 mb-2">Submission Received</h2>
        <p className="text-slate-600 mb-6">
          Thank you, {formData.name}. Our intake system has successfully processed your request. 
          A confirmation email has been sent to <strong>{formData.email}</strong>.
        </p>
        <button 
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: '',
              email: '',
              caseType: CASE_TYPES[0],
              description: '',
              state: '',
              urgency: URGENCIES[0]
            });
          }}
          className="text-indigo-600 font-medium hover:underline"
        >
          Submit another case (Demo Only)
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-sm border border-gray-200">
      <div className="mb-8 border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-semibold text-slate-800">New Client Intake</h2>
        <p className="text-sm text-slate-500 mt-1">Please provide details about your legal matter.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input 
              required
              name="name"
              type="text" 
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white text-slate-900 placeholder-gray-400"
              placeholder="e.g. Jane Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input 
              required
              name="email"
              type="email" 
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white text-slate-900 placeholder-gray-400"
              placeholder="jane@example.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Case Category</label>
            <select 
                name="caseType"
                value={formData.caseType}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-slate-900"
            >
                {CASE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            </div>
            <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
            <input 
                required
                name="state"
                type="text" 
                value={formData.state}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-slate-900 placeholder-gray-400"
                placeholder="e.g. California"
            />
            </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Urgency Level</label>
          <select 
            name="urgency"
            value={formData.urgency}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-slate-900"
          >
            {URGENCIES.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Case Description</label>
          <textarea 
            required
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none bg-white text-slate-900 placeholder-gray-400"
            placeholder="Briefly describe what happened and what assistance you need..."
          />
        </div>

        <div className="pt-4">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-slate-900 text-white py-2.5 px-4 rounded-md hover:bg-slate-800 transition-colors flex items-center justify-center font-medium disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analyzing & Processing...
              </>
            ) : (
              <>
                Submit Inquiry <Send className="w-4 h-4 ml-2" />
              </>
            )}
          </button>
          <p className="text-center text-xs text-gray-400 mt-3">
            Your information is secure and encrypted.
          </p>
        </div>
      </form>
    </div>
  );
};