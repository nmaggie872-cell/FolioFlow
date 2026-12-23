import React, { useState } from 'react';
import { LifeEventRecord } from '../types';
import { downloadHtmlFile, generateStandaloneHtml } from '../utils/htmlGenerator';
import { 
  Download, 
  Copy, 
  Check, 
  FileCode, 
  Trash2, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Briefcase, 
  Eye, 
  X, 
  Monitor, 
  Smartphone 
} from 'lucide-react';

interface EventCardProps {
  record: LifeEventRecord;
  onDelete: (id: string) => void;
  onUpdate: (updatedRecord: LifeEventRecord) => void;
  userMode?: 'creator' | 'recruiter';
}

export const EventCard: React.FC<EventCardProps> = ({ record, onDelete, onUpdate, userMode = 'creator' }) => {
  const [activeLens, setActiveLens] = useState<'itSupport' | 'software' | 'dataAi' | 'clientLeadership'>('itSupport');
  const [colWidth, setColWidth] = useState<'col-6' | 'col-4'>('col-6');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showFullHtml, setShowFullHtml] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownload = () => {
    const fullHtml = generateStandaloneHtml(record);
    downloadHtmlFile(record.filename, fullHtml);
  };

  // Build the copyable index.html card snippet based on selected column width
  const indexCardSnippet = `<!-- Paste inside <main class="bento-grid"> on index.html -->
<div class="card ${colWidth}">
    <h2>${record.title}</h2>
    <p>${record.indexCardSummary}</p>
    <a href="${record.filename}" class="btn">Explore →</a>
</div>`;

  const getActiveBullets = () => {
    switch (activeLens) {
      case 'itSupport':
        return record.fourLenses.itSupport || [];
      case 'software':
        return record.fourLenses.software || [];
      case 'dataAi':
        return record.fourLenses.dataAi || [];
      case 'clientLeadership':
        return record.fourLenses.clientLeadership || [];
      default:
        return [];
    }
  };

  const removeMetric = (index: number) => {
    const updatedMetrics = record.metrics.filter((_, i) => i !== index);
    onUpdate({ ...record, metrics: updatedMetrics });
  };

  const verifyMetric = (index: number) => {
    const updatedMetrics = record.metrics.map((m, i) => 
      i === index ? { ...m, isVerifiedByUser: true } : m
    );
    onUpdate({ ...record, metrics: updatedMetrics });
  };

  return (
    <div className="bg-[#f9fafb] border border-gray-200 hover:border-indigo-300 rounded-[28px] p-6 sm:p-7 transition-all shadow-xs hover:shadow-md text-gray-800">
      
      {/* Top Meta Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-200">
        
        <div className="flex items-center flex-wrap gap-2 text-xs">
          <span className="px-3 py-1 rounded-full font-semibold bg-indigo-50 text-indigo-600 border border-indigo-200">
            {record.badge || record.category}
          </span>

          <span className="flex items-center gap-1 text-gray-500 font-medium">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>{record.dateStr}</span>
          </span>

          <span className="text-gray-300">•</span>
          
          <span className="text-gray-600 font-medium">
            {record.institution}
          </span>

          <span className="text-gray-300">•</span>

          <span className="font-mono text-indigo-700 font-semibold bg-white px-2.5 py-0.5 rounded-lg border border-gray-200">
            {record.filename}
          </span>
        </div>

        {/* Delete button (Only visible in Creator mode) */}
        {userMode === 'creator' && (
          <button
            onClick={() => onDelete(record.id)}
            className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-gray-100 transition-colors self-end sm:self-auto cursor-pointer"
            title="Delete record"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}

      </div>

      {/* Main Title & Subtitle */}
      <div className="mt-4 mb-4">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight font-sans">
          {record.title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
          {record.subtitle || record.overview.substring(0, 160) + '...'}
        </p>

        {/* Verifiable Metrics (Rule 1 Enforcement) */}
        {record.metrics && record.metrics.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
            {record.metrics.map((metric, idx) => (
              <div
                key={idx}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${
                  metric.isVerifiedByUser
                    ? 'bg-[#ebf1ec] text-[#2b4434] border-[#d2ded4]'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {metric.isVerifiedByUser ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#41684e]" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                )}
                <span className="font-mono">{metric.text}</span>

                {!metric.isVerifiedByUser && userMode === 'creator' && (
                  <div className="flex items-center gap-1.5 ml-1 border-l border-amber-300 pl-1.5 font-sans">
                    <button
                      onClick={() => verifyMetric(idx)}
                      className="text-[11px] text-[#2b4434] hover:underline font-semibold cursor-pointer"
                      title="Confirm this metric is accurate"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => removeMetric(idx)}
                      className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                      title="Remove unverified metric"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Split Deliverables Layout */}
      <div className="grid lg:grid-cols-2 gap-5 mt-5">
        
        {/* Deliverable 1: Website Deliverables (www.mjnyamdavaa.com) */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-indigo-600" />
                Website Deliverables (www.mjnyamdavaa.com)
              </span>
              <span className="text-[11px] font-mono text-indigo-600 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                GitHub Root
              </span>
            </div>

            {/* Step 1: Download Button & Preview Button */}
            <div className="mt-3.5 p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">
                    1. Standalone Page File
                  </span>
                  <span className="text-[11px] text-gray-500">
                    Drop into your GitHub repository root
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPreviewOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-gray-100 text-gray-700 font-semibold text-xs transition-colors border border-gray-200 cursor-pointer shadow-xs"
                    title="Live interactive page preview"
                  >
                    <Eye className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Preview</span>
                  </button>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shadow-sm cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download {record.filename}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2: Index.html card snippet with width toggle */}
            <div className="mt-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">
                    2. Card for index.html
                  </span>
                  <span className="text-[11px] text-gray-500">
                    Paste inside &lt;main class="bento-grid"&gt;
                  </span>
                </div>

                {/* Width selector */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-gray-200 text-xs">
                  <button
                    onClick={() => setColWidth('col-6')}
                    className={`px-2.5 py-0.5 rounded-md font-mono text-xs font-semibold cursor-pointer ${
                      colWidth === 'col-6' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-900'
                    }`}
                    title="Half row width"
                  >
                    col-6
                  </button>
                  <button
                    onClick={() => setColWidth('col-4')}
                    className={`px-2.5 py-0.5 rounded-md font-mono text-xs font-semibold cursor-pointer ${
                      colWidth === 'col-4' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-900'
                    }`}
                    title="Third row width"
                  >
                    col-4
                  </button>
                </div>
              </div>

              {/* Code block */}
              <div className="relative">
                <pre className="p-3 rounded-xl bg-white border border-gray-200 text-[11px] font-mono text-indigo-900 overflow-x-auto leading-relaxed shadow-xs">
                  {indexCardSnippet}
                </pre>
                <button
                  onClick={() => handleCopy(indexCardSnippet, 'card-snippet')}
                  className="absolute right-2 top-2 p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 border border-gray-200 transition-colors cursor-pointer"
                  title="Copy Card Snippet"
                >
                  {copiedKey === 'card-snippet' ? (
                    <Check className="w-3.5 h-3.5 text-[#41684e]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Toggle to view raw full HTML */}
          <div className="border-t border-gray-100 pt-2">
            <button
              onClick={() => setShowFullHtml(!showFullHtml)}
              className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center gap-1 font-semibold cursor-pointer"
            >
              <span>{showFullHtml ? 'Hide' : 'Inspect'} Complete Standalone HTML Code</span>
              {showFullHtml ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showFullHtml && (
              <div className="mt-2.5 relative">
                <pre className="p-3.5 rounded-xl bg-white border border-gray-200 text-[11px] font-mono text-gray-700 max-h-56 overflow-y-auto leading-relaxed shadow-xs">
                  {generateStandaloneHtml(record)}
                </pre>
                <button
                  onClick={() => handleCopy(generateStandaloneHtml(record), 'full-html')}
                  className="absolute right-3 top-3 p-1.5 rounded-lg bg-gray-100 text-gray-600 hover:text-gray-900 border border-gray-200 cursor-pointer"
                  title="Copy Full HTML"
                >
                  {copiedKey === 'full-html' ? <Check className="w-3.5 h-3.5 text-[#41684e]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Deliverable 2: Multi-Lens Resume Bullets */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between space-y-3 shadow-xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <span className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-indigo-600" />
                Tailored Resume Bullets (4 Lenses)
              </span>
              <button
                onClick={() => handleCopy(getActiveBullets().map(b => `• ${b}`).join('\n'), 'active-lens')}
                className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer"
              >
                {copiedKey === 'active-lens' ? (
                  <Check className="w-3.5 h-3.5 text-[#41684e]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>Copy Active Bullets</span>
              </button>
            </div>

            {/* 4 Lens Tabs */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl border border-gray-200 my-3 overflow-x-auto text-[11px]">
              <button
                onClick={() => setActiveLens('itSupport')}
                className={`px-3 py-1 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeLens === 'itSupport'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                IT Support & Systems
              </button>
              <button
                onClick={() => setActiveLens('software')}
                className={`px-3 py-1 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeLens === 'software'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Software & Logic
              </button>
              <button
                onClick={() => setActiveLens('dataAi')}
                className={`px-3 py-1 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeLens === 'dataAi'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Data Analysis & AI
              </button>
              <button
                onClick={() => setActiveLens('clientLeadership')}
                className={`px-3 py-1 rounded-lg font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeLens === 'clientLeadership'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Client & Leadership
              </button>
            </div>

            {/* Bullet points list */}
            <ul className="space-y-2 text-xs">
              {getActiveBullets().map((bullet, idx) => (
                <li
                  key={idx}
                  className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 flex items-start justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-indigo-600 font-bold">•</span>
                    <span className="leading-relaxed">{bullet}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(bullet, `bullet-${idx}`)}
                    className="p-1 text-gray-400 hover:text-gray-800 shrink-0 cursor-pointer"
                    title="Copy individual bullet"
                  >
                    {copiedKey === `bullet-${idx}` ? (
                      <Check className="w-3.5 h-3.5 text-[#41684e]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Recruiter Strategy Tip */}
          {record.recruiterTip && (
            <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-950">
              <span className="font-bold text-indigo-700 flex items-center gap-1 mb-0.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                Hiring Strategy Tip:
              </span>
              <span>{record.recruiterTip}</span>
            </div>
          )}

        </div>

      </div>

      {/* Interactive Live Page Preview Modal */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-5xl h-[92vh] bg-white border border-gray-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <span>Live Page Preview:</span>
                    <span className="font-mono text-indigo-600 font-semibold">{record.filename}</span>
                  </h4>
                  <span className="text-[11px] text-gray-500">
                    Matches www.mjnyamdavaa.com design tokens (Plus Jakarta Sans, Bento Grid, Canvas)
                  </span>
                </div>
              </div>

              {/* Viewport switch and actions */}
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center bg-gray-200/80 rounded-xl p-1 text-xs">
                  <button
                    onClick={() => setPreviewDevice('desktop')}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      previewDevice === 'desktop' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    onClick={() => setPreviewDevice('mobile')}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      previewDevice === 'mobile' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .html</span>
                </button>

                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-gray-800 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Iframe Viewport */}
            <div className="flex-1 bg-gray-100 p-2 sm:p-4 flex items-center justify-center overflow-hidden">
              <div 
                className={`h-full bg-white rounded-2xl shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 ${
                  previewDevice === 'mobile' ? 'w-[375px] max-w-full' : 'w-full'
                }`}
              >
                <iframe
                  title={`Preview of ${record.title}`}
                  srcDoc={generateStandaloneHtml(record)}
                  className="w-full h-full border-0"
                  sandbox="allow-scripts"
                />
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
