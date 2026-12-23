import React from 'react';
import { UserMode } from '../types';
import { 
  X, 
  Sparkles, 
  FolderGit2, 
  TrendingUp, 
  MessageSquare, 
  ShieldCheck, 
  Eye, 
  Wrench, 
  ArrowRight,
  Layers,
  CheckCircle2,
  Briefcase
} from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMode: (mode: UserMode) => void;
  currentMode: UserMode;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  isOpen,
  onClose,
  onSelectMode,
  currentMode,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white border border-gray-200 rounded-3xl shadow-2xl p-6 sm:p-8 my-8 text-gray-800 max-h-[92vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-900 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Welcome Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white flex items-center justify-center shadow-md shadow-indigo-500/25 shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-1 border border-indigo-200">
              Welcome to FolioFlow
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight font-sans">
              AI Portfolio Autopilot for www.mjnyamdavaa.com
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Zero-friction bridge turning student milestones into recruiter-grade portfolio updates and verified resume assets.
            </p>
          </div>
        </div>

        {/* What It Does Section */}
        <div className="bg-[#f9fafb] border border-gray-200 rounded-2xl p-5 mb-6">
          <h3 className="text-sm font-bold text-gray-900 mb-2 font-sans flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#41684e]" />
            What This App Does for MJ
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            As a Computer Information Systems student graduating Fall 2026, manual website maintenance took 45+ minutes per project. FolioFlow automates the entire pipeline: speak or braindump raw notes after any coursework lab or project, and the AI compiles production-ready <strong className="text-indigo-600 font-mono">.html</strong> files and Bento cards styled to match <strong>www.mjnyamdavaa.com</strong>, complete with verified STAR metrics.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="mb-6">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
            Core Features & Capabilities
          </h3>

          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            
            {/* Feature 1 */}
            <div className="p-3.5 rounded-xl bg-white border border-gray-200 shadow-xs hover:border-indigo-300 transition-all">
              <div className="flex items-center gap-2 font-bold text-gray-900 mb-1">
                <FolderGit2 className="w-4 h-4 text-indigo-600" />
                <span>GitHub-Direct HTML Compiler</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Generates standalone <code className="text-indigo-600 font-mono font-medium">[slug].html</code> detail pages and 12-column Bento Grid cards for <code className="text-gray-700 font-mono">index.html</code>.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-3.5 rounded-xl bg-white border border-gray-200 shadow-xs hover:border-indigo-300 transition-all">
              <div className="flex items-center gap-2 font-bold text-gray-900 mb-1">
                <ShieldCheck className="w-4 h-4 text-[#41684e]" />
                <span>Verifiable Metrics & 4-Lens Bullets</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Anti-hallucination guardrails flag verified vs. inferred metrics. Generates targeted ATS bullets for IT Support, Software, Data/AI, and Leadership.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-3.5 rounded-xl bg-white border border-gray-200 shadow-xs hover:border-indigo-300 transition-all">
              <div className="flex items-center gap-2 font-bold text-gray-900 mb-1">
                <TrendingUp className="w-4 h-4 text-indigo-600" />
                <span>Recruiter Bar Raiser Audit</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Analyzes portfolio readiness against 2026 hiring standards, flags blind spots, and provides a 4-week employment roadmap.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-3.5 rounded-xl bg-white border border-gray-200 shadow-xs hover:border-indigo-300 transition-all">
              <div className="flex items-center gap-2 font-bold text-gray-900 mb-1">
                <MessageSquare className="w-4 h-4 text-indigo-600" />
                <span>AI Career Analyst Coach</span>
              </div>
              <p className="text-gray-500 leading-relaxed">
                Conversational coach grounded in MJ's actual background to help craft elevator pitches, outreach DMs, and interview responses.
              </p>
            </div>

          </div>
        </div>

        {/* Two Views Explanation */}
        <div className="border border-indigo-100 bg-indigo-50/60 rounded-2xl p-4 sm:p-5 mb-6">
          <h3 className="text-xs font-bold text-indigo-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-600" />
            Two Distinct Experience Views
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-white p-3 rounded-xl border border-indigo-100 shadow-xs">
              <span className="font-bold text-gray-900 flex items-center gap-1.5 mb-1">
                <Wrench className="w-3.5 h-3.5 text-indigo-600" />
                MJ's Creator Studio (Admin)
              </span>
              <p className="text-gray-500 leading-relaxed">
                Full drafting workspace to record voice memos, generate files, verify metrics, customize filenames, and sync with GitHub.
              </p>
            </div>

            <div className="bg-white p-3 rounded-xl border border-indigo-100 shadow-xs">
              <span className="font-bold text-gray-900 flex items-center gap-1.5 mb-1">
                <Eye className="w-3.5 h-3.5 text-[#41684e]" />
                Public Recruiter Showcase
              </span>
              <p className="text-gray-500 leading-relaxed">
                Hides internal drafts and messy notes. Spotlights MJ's verified work, verifiable metrics, and <strong>showcases this automated portfolio workflow as a demonstrable systems skill</strong>!
              </p>
            </div>
          </div>
        </div>

        {/* Where to Start - CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-gray-200">
          <div className="text-xs text-gray-500 font-medium">
            Where would you like to begin?
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={() => {
                onSelectMode('recruiter');
                onClose();
              }}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                currentMode === 'recruiter'
                  ? 'bg-[#2b4434] text-white border-[#2b4434] shadow-xs hover:bg-[#203628]'
                  : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Explore Recruiter View</span>
            </button>

            <button
              onClick={() => {
                onSelectMode('creator');
                onClose();
              }}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              <span>Open MJ's Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
