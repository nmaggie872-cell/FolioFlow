import React from 'react';
import { 
  X, 
  Brain, 
  Zap, 
  ArrowRight, 
  ShieldAlert,
  Cpu
} from 'lucide-react';

interface WhyAiGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhyAiGuide: React.FC<WhyAiGuideProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-3xl shadow-2xl p-6 sm:p-8 my-8 text-gray-800 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-900 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center shadow-xs">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight font-sans">
              Why an Event-Stream Autopilot is the Best Fit for www.mjnyamdavaa.com
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Why manual HTML updating creates friction, and how this autopilot keeps your GitHub site continuously fresh.
            </p>
          </div>
        </div>

        <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
          
          {/* Section 1: The Root Problem */}
          <div className="bg-[#f9fafb] p-5 sm:p-6 rounded-2xl border border-gray-200">
            <h3 className="text-base font-bold text-rose-700 flex items-center gap-2 mb-2 font-sans">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              The Root Bottleneck: High Activation Energy
            </h3>
            <p className="text-gray-700 mb-4 text-xs sm:text-sm">
              As a student rushing to get employed before year-end, you are coding, completing systems labs, and leading projects. But updating <span className="text-indigo-600 font-mono font-semibold">www.mjnyamdavaa.com</span> manually takes 45+ minutes per project because:
            </p>
            <ul className="grid sm:grid-cols-3 gap-3 text-xs">
              <li className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-xs">
                <span className="font-bold text-gray-900 block mb-1">1. Boilerplate Fatigue</span>
                Manually writing navbar HTML, bento cards, gradient canvas scripts, and CSS layouts every time.
              </li>
              <li className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-xs">
                <span className="font-bold text-gray-900 block mb-1">2. Memory Decay</span>
                Weeks later, you forget the exact measurable achievements or technical roadblocks you overcame.
              </li>
              <li className="bg-white p-3.5 rounded-xl border border-gray-200 shadow-xs">
                <span className="font-bold text-gray-900 block mb-1">3. Framing Mismatch</span>
                Recruiters look for STAR architecture and verifiable impact, while students often write passive task lists.
              </li>
            </ul>
          </div>

          {/* Section 2: Why This AI Architecture is the Best Fit */}
          <div>
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 mb-3.5 font-sans">
              <Zap className="w-4 h-4 text-indigo-600" />
              The 4 Core Pillars of FolioFlow
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4 text-xs">
              
              <div className="p-4 rounded-2xl bg-[#f9fafb] border border-gray-200 shadow-xs">
                <div className="flex items-center gap-2 text-indigo-600 font-bold mb-1.5 text-sm font-sans">
                  <span className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs">1</span>
                  15-Second Voice or Braindump Capture
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Record a voice memo right after finishing a lab or hackathon. Gemini extracts the core technical essence without requiring manual styling.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#f9fafb] border border-gray-200 shadow-xs">
                <div className="flex items-center gap-2 text-indigo-600 font-bold mb-1.5 text-sm font-sans">
                  <span className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs">2</span>
                  Direct GitHub HTML Generation
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Generates standalone HTML files matching your website's exact design system (canvas animation, 12-column Bento Grid, stat cards) ready to commit.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#f9fafb] border border-gray-200 shadow-xs">
                <div className="flex items-center gap-2 text-indigo-600 font-bold mb-1.5 text-sm font-sans">
                  <span className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs">3</span>
                  4-Domain ATS Resume Lenses
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Every achievement is framed specifically for IT Support, Software Engineering, Data/AI, or Client Leadership roles without generic fluff.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#f9fafb] border border-gray-200 shadow-xs">
                <div className="flex items-center gap-2 text-indigo-600 font-bold mb-1.5 text-sm font-sans">
                  <span className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs">4</span>
                  Verifiable Metrics Guardrails
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Strictly protects against fabricated metrics: only verifiable student scope is highlighted, protecting your credibility with interviewers.
                </p>
              </div>

            </div>
          </div>

          {/* Section 3: How mjnyamdavaa.com integrates */}
          <div className="p-5 sm:p-6 rounded-2xl bg-indigo-50/70 border border-indigo-100">
            <h3 className="text-base font-bold text-indigo-900 flex items-center gap-2 mb-2 font-sans">
              <Cpu className="w-4 h-4 text-indigo-600" />
              Direct GitHub Repository Sync
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              Drop the generated <code className="bg-white px-2 py-0.5 rounded border border-indigo-200 text-indigo-700 font-mono text-xs">[slug].html</code> directly into your repo root alongside <code className="bg-white px-2 py-0.5 rounded border border-indigo-200 text-indigo-700 font-mono text-xs">index.html</code>, paste the 4-line Bento card snippet, and run <code className="bg-white px-2 py-0.5 rounded border border-indigo-200 text-indigo-700 font-mono text-xs">git push</code>. Your site updates automatically!
            </p>
          </div>

          {/* Action CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-gray-200">
            <div className="text-xs text-gray-500">
              Ready to log an accomplishment or update your site?
            </div>
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Back to Autopilot</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
