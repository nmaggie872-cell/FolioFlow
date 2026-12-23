import React from 'react';
import { TargetRole } from '../types';
import { 
  ShieldCheck, 
  Terminal, 
  Award, 
  Mail, 
  ExternalLink, 
  GitBranch, 
  Cpu, 
  Layers, 
  CheckCircle2,
  Sparkles,
  Download,
  Calendar
} from 'lucide-react';

interface RecruiterDossierHeaderProps {
  targetRole: TargetRole;
  eventCount: number;
}

export const RecruiterDossierHeader: React.FC<RecruiterDossierHeaderProps> = ({
  targetRole,
  eventCount,
}) => {
  return (
    <div className="space-y-6 mb-8">
      
      {/* Mode Banner Indicator */}
      <div className="bg-[#f2f6f3] border border-[#d2ded4] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#2b4434] shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#41684e] shrink-0"></span>
          <span className="font-bold">Public Recruiter Showcase Mode Active</span>
          <span className="text-[#41684e] hidden md:inline">• Private draft forms and raw notes are hidden. Verified accomplishments and architecture are spotlighted.</span>
        </div>
        <span className="font-semibold text-[#2b4434] bg-white/95 px-2.5 py-1 rounded-lg border border-[#d2ded4] shrink-0">
          Viewing as: Prospective Employer
        </span>
      </div>

      {/* Main Candidate Dossier Card */}
      <div className="bg-[#f9fafb] border border-gray-200 rounded-[28px] p-6 sm:p-8 shadow-xs hover:border-gray-300 transition-all">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
                Candidate Portfolio Dossier
              </span>
              <span className="px-3 py-1 rounded-full bg-[#ebf1ec] border border-[#d2ded4] text-[#2b4434] text-xs font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#41684e]" />
                Targeting: {targetRole}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-sans">
              MJ Nyamdavaa
            </h1>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Computer Information Systems student at <strong>Tulsa Community College</strong> (Graduating Fall 2026) with previous systems & computational architecture background at <strong>Oklahoma State University</strong>. Proven track record across hardware systems diagnostics, Linux command-line automation, Python, and generative AI systems.
            </p>

            {/* Verified Credentials Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-800 font-semibold shadow-xs flex items-center gap-1.5">
                <Award className="w-4 h-4 text-indigo-600" />
                CompTIA A+ Core 1 (Pearson Verified)
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-800 font-semibold shadow-xs flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-600" />
                Google AI Career Certificate
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-800 font-semibold shadow-xs flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-cyan-600" />
                Linux CLI & Shell Scripting
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-800 font-semibold shadow-xs flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#41684e]" />
                98% Placement Rate (Monarch Agency)
              </span>
            </div>
          </div>

          {/* Quick Recruiter Actions */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href="mailto:mjnyamdavaa1@gmail.com?subject=Interview Inquiry regarding your portfolio (www.mjnyamdavaa.com)"
              className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact / Schedule Interview</span>
            </a>

            <a
              href="https://www.mjnyamdavaa.com"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-semibold text-xs transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4 text-indigo-600" />
              <span>Visit www.mjnyamdavaa.com</span>
            </a>
          </div>

        </div>
      </div>

      {/* Demonstrable Skill Spotlight: Automated Portfolio & GitHub Deployment */}
      <div className="bg-indigo-50/60 border border-indigo-200 rounded-[28px] p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 block">
                Demonstrable Technical Skill
              </span>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-sans">
                Automated Portfolio Architecture & CI/CD Pipeline
              </h3>
            </div>
          </div>

          <span className="self-start px-3 py-1 rounded-full bg-white text-indigo-700 border border-indigo-200 text-xs font-semibold shadow-xs">
            Systems & DevOps Discipline
          </span>
        </div>

        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
          Rather than relying on closed-source website builders with heavy overhead, MJ engineered a custom automated pipeline to maintain <strong>www.mjnyamdavaa.com</strong>. This app (FolioFlow) transforms raw milestone braindumps into standardized, production-ready HTML pages and Bento Grid cards deployed directly to GitHub Pages:
        </p>

        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          
          <div className="p-3.5 rounded-2xl bg-white border border-indigo-100 shadow-xs">
            <span className="font-bold text-gray-900 block mb-1">1. Zero-Bloat Static Engine</span>
            <p className="text-gray-500 leading-relaxed">
              Native HTML5, modern CSS custom properties, and 2D Canvas physics delivering near 100/100 Lighthouse performance.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-indigo-100 shadow-xs">
            <span className="font-bold text-gray-900 block mb-1">2. Verifiable Metrics Discipline</span>
            <p className="text-gray-500 leading-relaxed">
              Every project enforces audited, verifiable student scope with strict anti-hallucination guardrails.
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-indigo-100 shadow-xs">
            <span className="font-bold text-gray-900 block mb-1">3. Git Version Control Sync</span>
            <p className="text-gray-500 leading-relaxed">
              Modular files version-controlled in GitHub (<code className="text-indigo-600 font-mono">nmaggie872-cell.github.io</code>) with automated build deployments.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
