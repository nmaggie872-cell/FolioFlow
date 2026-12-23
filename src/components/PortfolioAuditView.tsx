import React, { useState, useEffect } from 'react';
import { TargetRole, LifeEventRecord, PortfolioAudit } from '../types';
import { 
  TrendingUp, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Loader2, 
  Copy, 
  Check, 
  RefreshCw, 
  ShieldCheck,
  Target
} from 'lucide-react';

interface PortfolioAuditViewProps {
  events: LifeEventRecord[];
  targetRole: TargetRole;
}

export const PortfolioAuditView: React.FC<PortfolioAuditViewProps> = ({ events, targetRole }) => {
  const [audit, setAudit] = useState<PortfolioAudit | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fetchAudit = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/analyze-portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          events: events.map((e) => ({
            title: e.title,
            category: e.category,
            keywords: e.keywords,
            metrics: e.metrics,
            summary: e.indexCardSummary || e.subtitle,
            badge: e.badge,
            fourLenses: e.fourLenses,
          })),
          targetRole,
          candidateName: 'MJ Nyamdavaa',
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || data.error || 'Failed to analyze portfolio');
      }

      setAudit(data.data);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to conduct audit. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!audit) {
      fetchAudit();
    }
  }, [targetRole]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6 text-gray-800">
      
      {/* Header Banner */}
      <div className="bg-[#f9fafb] border border-gray-200 rounded-[28px] p-6 sm:p-7 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200">
              <TrendingUp className="w-4 h-4" />
            </span>
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight font-sans">
              Recruiter Bar Raiser Audit for www.mjnyamdavaa.com
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Benchmarking your {events.length} logged accomplishments against current hiring bars for <span className="text-indigo-600 font-semibold">{targetRole}</span> to close job offers by year-end.
          </p>
        </div>

        <button
          onClick={fetchAudit}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 text-xs font-semibold transition-all shrink-0 cursor-pointer disabled:opacity-50 shadow-xs"
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
          ) : (
            <RefreshCw className="w-3.5 h-3.5 text-indigo-600" />
          )}
          <span>Re-run Recruiter Audit</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs font-medium">
          {errorMsg}
        </div>
      )}

      {isLoading && !audit && (
        <div className="bg-[#f9fafb] border border-gray-200 rounded-[28px] p-12 text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto" />
          <h3 className="text-base font-bold text-gray-900">Evaluating Portfolio & Benchmarking Against Tech Roles...</h3>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
            Our AI hiring engine is reviewing your project architecture, verifiable metrics, and technical depth.
          </p>
        </div>
      )}

      {audit && (
        <div className="space-y-6">
          
          {/* Readiness Score Card */}
          <div className="grid sm:grid-cols-3 gap-4">
            
            <div className="bg-[#f9fafb] border border-gray-200 rounded-[24px] p-6 flex flex-col justify-between shadow-xs">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Employability Readiness
              </span>
              <div className="my-3 flex items-baseline gap-2">
                <span className="text-5xl font-extrabold text-indigo-600 font-sans">
                  {audit.readinessScore}
                </span>
                <span className="text-gray-400 text-base font-semibold">/ 100</span>
              </div>
              <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${audit.readinessScore}%` }}
                />
              </div>
            </div>

            <div className="bg-[#f9fafb] border border-gray-200 rounded-[24px] p-6 flex flex-col justify-between shadow-xs">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Recruiter Verdict Tier
              </span>
              <div className="my-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#ebf1ec] text-[#2b4434] border border-[#d2ded4]">
                  <ShieldCheck className="w-4 h-4 text-[#41684e]" />
                  {audit.readinessTier}
                </span>
              </div>
              <span className="text-xs text-gray-500">
                Puts you in the top 15% of student candidates with verified scope.
              </span>
            </div>

            <div className="bg-[#f9fafb] border border-gray-200 rounded-[24px] p-6 flex flex-col justify-between shadow-xs">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                Target Timeline
              </span>
              <div className="my-3">
                <span className="text-base font-bold text-gray-900 block font-sans">
                  Employed by End of 2026
                </span>
                <span className="text-xs text-gray-500">
                  Active fall/winter campus hiring sprint
                </span>
              </div>
              <span className="text-xs text-indigo-600 font-semibold">
                4-week plan outlined below
              </span>
            </div>

          </div>

          {/* Strengths and Gaps */}
          <div className="grid md:grid-cols-2 gap-5">
            
            {/* Standout Strengths */}
            <div className="bg-[#f9fafb] border border-gray-200 rounded-[24px] p-6 space-y-3.5 shadow-xs">
              <h3 className="text-sm font-bold text-[#2b4434] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#41684e]" />
                Standout Hiring Strengths
              </h3>
              <ul className="space-y-2.5 text-xs">
                {audit.standoutStrengths.map((str, i) => (
                  <li key={i} className="p-3.5 rounded-2xl bg-white border border-gray-200 flex items-start gap-2.5 shadow-xs">
                    <span className="w-4 h-4 rounded-full bg-[#ebf1ec] text-[#2b4434] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-gray-700 leading-relaxed font-medium">{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Critical Gaps */}
            <div className="bg-[#f9fafb] border border-gray-200 rounded-[24px] p-6 space-y-3.5 shadow-xs">
              <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                Critical Blindspots & Missing Elements
              </h3>
              <ul className="space-y-2.5 text-xs">
                {audit.criticalGaps.map((gap, i) => (
                  <li key={i} className="p-3.5 rounded-2xl bg-white border border-gray-200 flex items-start gap-2.5 shadow-xs">
                    <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      !
                    </span>
                    <span className="text-gray-700 leading-relaxed font-medium">{gap}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Recommended Homepage Copy for www.mjnyamdavaa.com */}
          <div className="bg-indigo-50/50 border border-indigo-200 rounded-[24px] p-6 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-indigo-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Recommended Hero Pitch for www.mjnyamdavaa.com</span>
              </div>
              <button
                onClick={() => handleCopy(`${audit.recommendedHomepageHero.headline}\n\n${audit.recommendedHomepageHero.subheading}`, 'hero')}
                className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer"
              >
                {copiedKey === 'hero' ? <Check className="w-3.5 h-3.5 text-[#41684e]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy Hero Copy</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-indigo-100 space-y-1.5 shadow-xs">
              <h4 className="text-base sm:text-lg font-bold text-gray-900 font-sans">
                "{audit.recommendedHomepageHero.headline}"
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {audit.recommendedHomepageHero.subheading}
              </p>
            </div>
          </div>

          {/* 30-Day Sprint Roadmap */}
          <div className="bg-[#f9fafb] border border-gray-200 rounded-[24px] p-6 sm:p-7 space-y-4 shadow-xs">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-600" />
              <h3 className="text-base font-bold text-gray-900 tracking-tight font-sans">
                30-Day Employment Roadmap: Close Gaps Before Year-End
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {audit.thirtyDayRoadmap.map((step, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white border border-gray-200 flex flex-col justify-between space-y-2 shadow-xs">
                  <div>
                    <span className="font-bold text-indigo-600 block mb-1">
                      {step.week}
                    </span>
                    <span className="font-semibold text-gray-900 block mb-1.5">
                      {step.action}
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-500 leading-relaxed border-t border-gray-100 pt-2">
                    {step.reason}
                  </span>
                </div>
              ))}
            </div>

            {/* Recruiter Strategy Summary */}
            <div className="p-4 rounded-2xl bg-white border border-gray-200 text-xs text-gray-700 leading-relaxed shadow-xs">
              <span className="font-bold text-gray-900 block mb-1">Recruiter Strategic Guidance:</span>
              <p>{audit.recruiterAdvice}</p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
