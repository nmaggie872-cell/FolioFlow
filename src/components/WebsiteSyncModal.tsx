import React, { useState } from 'react';
import { LifeEventRecord } from '../types';
import { generateStandaloneHtml, downloadHtmlFile } from '../utils/htmlGenerator';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  FileJson, 
  GitBranch, 
  Layers,
  Sparkles,
  FolderGit2
} from 'lucide-react';

interface WebsiteSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  events: LifeEventRecord[];
}

export const WebsiteSyncModal: React.FC<WebsiteSyncModalProps> = ({ isOpen, onClose, events }) => {
  const [activeTab, setActiveTab] = useState<'github-guide' | 'bento-grid' | 'download-html' | 'json'>('github-guide');
  const [colLayout, setColLayout] = useState<'col-6' | 'col-4'>('col-6');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Generate Bento Grid HTML snippet for index.html with all projects
  const allBentoCardsSnippet = `<!-- ============================================================
     BENTO GRID PROJECT CARDS FOR index.html (www.mjnyamdavaa.com)
     Paste inside <main class="bento-grid"> under Selected Technical & Design Projects
     ============================================================ -->
${events.map((e) => `<!-- Project Card: ${e.title} -->
<div class="card ${colLayout}">
    <h2>${e.title}</h2>
    <p>${e.indexCardSummary || e.subtitle}</p>
    <a href="${e.filename}" class="btn">Explore →</a>
</div>`).join('\n\n')}`;

  // JSON payload
  const jsonString = JSON.stringify(events, null, 2);

  const handleDownloadJson = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mjnyamdavaa-portfolio-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAllHtml = () => {
    events.forEach((record, idx) => {
      setTimeout(() => {
        const html = generateStandaloneHtml(record);
        downloadHtmlFile(record.filename, html);
      }, idx * 250);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-3xl shadow-2xl p-6 sm:p-8 my-8 text-gray-800 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-900 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center shadow-xs">
            <FolderGit2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight font-sans">
              GitHub Sync Center for www.mjnyamdavaa.com
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Zero-friction sync: download standalone <code className="text-indigo-600 font-mono">.html</code> files and drop them directly into your GitHub website repository.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-3 mb-6 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('github-guide')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-semibold transition-all cursor-pointer ${
              activeTab === 'github-guide' 
                ? 'bg-indigo-600 text-white shadow-xs' 
                : 'text-gray-600 hover:text-gray-900 bg-gray-50'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>GitHub Step-by-Step Flow</span>
          </button>

          <button
            onClick={() => setActiveTab('bento-grid')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-semibold transition-all cursor-pointer ${
              activeTab === 'bento-grid' 
                ? 'bg-indigo-600 text-white shadow-xs' 
                : 'text-gray-600 hover:text-gray-900 bg-gray-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>index.html Bento Cards ({events.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('download-html')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-semibold transition-all cursor-pointer ${
              activeTab === 'download-html' 
                ? 'bg-indigo-600 text-white shadow-xs' 
                : 'text-gray-600 hover:text-gray-900 bg-gray-50'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>Download Project Pages</span>
          </button>

          <button
            onClick={() => setActiveTab('json')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-semibold transition-all cursor-pointer ${
              activeTab === 'json' 
                ? 'bg-indigo-600 text-white shadow-xs' 
                : 'text-gray-600 hover:text-gray-900 bg-gray-50'
            }`}
          >
            <FileJson className="w-4 h-4" />
            <span>JSON Backup</span>
          </button>
        </div>

        {/* Tab 1: GitHub Step-by-Step Workflow */}
        {activeTab === 'github-guide' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-xs sm:text-sm text-indigo-950 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-indigo-900 mb-1">Tailored for your GitHub Pages repository structure:</p>
                <p className="text-gray-600 leading-relaxed">
                  Your website <strong className="text-indigo-600">www.mjnyamdavaa.com</strong> is powered by your GitHub repository with HTML files in the root folder (<code className="text-gray-900 font-mono">index.html</code>, <code className="text-gray-900 font-mono">biomimetic.html</code>, etc.). Here is the exact 4-step workflow to push new updates:
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              
              {/* Step 1 */}
              <div className="p-5 rounded-2xl bg-[#f9fafb] border border-gray-200">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">1</span>
                  <h3 className="font-bold text-sm text-gray-900 font-sans">Generate & Download the Project HTML Page</h3>
                </div>
                <p className="text-xs text-gray-600 mb-3 ml-8 leading-relaxed">
                  Log your achievement in FolioFlow, click <span className="text-indigo-600 font-semibold">Download .html</span> on the card. The file is already named with your url slug (e.g. <code className="bg-white px-2 py-0.5 rounded border border-gray-200 text-indigo-600 font-mono">comptia-a-plus-mobile-devices.html</code>).
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-5 rounded-2xl bg-[#f9fafb] border border-gray-200">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">2</span>
                  <h3 className="font-bold text-sm text-gray-900 font-sans">Place in Your GitHub Repository Root</h3>
                </div>
                <p className="text-xs text-gray-600 mb-3 ml-8 leading-relaxed">
                  Drop the downloaded file right alongside your existing <code className="text-gray-900 font-mono">index.html</code> file in your local repository folder (or click "Add file" &gt; "Upload files" on GitHub web).
                </p>
                <div className="ml-8 p-3.5 rounded-xl bg-white border border-gray-200 text-xs font-mono text-gray-700 shadow-xs">
                  📁 nmaggie872-cell.github.io/<br />
                  ├── 📄 index.html<br />
                  ├── 📄 biomimetic.html<br />
                  ├── 📄 <span className="text-indigo-600 font-bold">new-project-slug.html</span> &nbsp;← Place here<br />
                  └── 📁 image/ (optional screenshots)
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-5 rounded-2xl bg-[#f9fafb] border border-gray-200">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">3</span>
                  <h3 className="font-bold text-sm text-gray-900 font-sans">Paste the Bento Card into index.html</h3>
                </div>
                <p className="text-xs text-gray-600 mb-3 ml-8 leading-relaxed">
                  Open your <code className="text-gray-900 font-mono">index.html</code>. Locate the <code className="text-indigo-600 font-mono">&lt;main class="bento-grid"&gt;</code> section, and paste the 4-line Bento Card snippet under <span className="text-gray-900 font-semibold">Selected Technical & Design Projects</span>.
                </p>
              </div>

              {/* Step 4 */}
              <div className="p-5 rounded-2xl bg-[#f9fafb] border border-gray-200">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">4</span>
                  <h3 className="font-bold text-sm text-gray-900 font-sans">Commit and Push to GitHub</h3>
                </div>
                <p className="text-xs text-gray-600 mb-2 ml-8 leading-relaxed">
                  In your VS Code terminal or Git bash, run:
                </p>
                <div className="ml-8 p-3 rounded-xl bg-white border border-gray-200 flex items-center justify-between font-mono text-xs text-indigo-700 shadow-xs">
                  <span>git add . && git commit -m "Add new portfolio project" && git push</span>
                  <button
                    onClick={() => handleCopy('git add . && git commit -m "Add new portfolio project" && git push', 'gitcmd')}
                    className="text-gray-500 hover:text-gray-900 px-2 py-1 cursor-pointer"
                  >
                    {copiedKey === 'gitcmd' ? <Check className="w-3.5 h-3.5 text-[#41684e]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-[11px] text-gray-500 mt-2.5 ml-8">
                  Within 60 seconds, GitHub Pages automatically deploys and your live website at <span className="text-indigo-600 font-semibold">www.mjnyamdavaa.com</span> has the new project live!
                </p>
              </div>

              {/* Namecheap & www DNS Helper */}
              <div className="p-5 rounded-2xl bg-indigo-50/60 border border-indigo-100">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">🌐</span>
                  <h3 className="font-bold text-sm text-gray-900 font-sans">Namecheap DNS: Enable www.mjnyamdavaa.com</h3>
                </div>
                <p className="text-xs text-gray-600 mb-3 ml-8 leading-relaxed">
                  To connect <strong className="text-gray-900">www.mjnyamdavaa.com</strong> to your GitHub Pages repository (<code className="text-indigo-600 font-mono">nmaggie872-cell.github.io</code>) in Namecheap:
                </p>
                <div className="ml-8 space-y-2.5 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
                    <div>
                      <span className="font-bold text-gray-900 block font-mono">CNAME Record (for www)</span>
                      <span className="text-gray-500 text-[11px]">Host: <code className="font-mono text-gray-800">www</code> • Target: <code className="font-mono text-indigo-600">nmaggie872-cell.github.io.</code></span>
                    </div>
                    <button
                      onClick={() => handleCopy('nmaggie872-cell.github.io.', 'cname-val')}
                      className="text-xs text-indigo-600 font-semibold flex items-center gap-1 hover:underline cursor-pointer shrink-0"
                    >
                      {copiedKey === 'cname-val' ? <Check className="w-3.5 h-3.5 text-[#41684e]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copy Target</span>
                    </button>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
                    <div>
                      <span className="font-bold text-gray-900 block font-mono">GitHub Pages Settings</span>
                      <span className="text-gray-500 text-[11px]">In repository <code className="font-mono text-gray-800">Settings → Pages</code>, set Custom domain to: <code className="font-mono text-indigo-600">www.mjnyamdavaa.com</code></span>
                    </div>
                    <button
                      onClick={() => handleCopy('www.mjnyamdavaa.com', 'custom-domain-val')}
                      className="text-xs text-indigo-600 font-semibold flex items-center gap-1 hover:underline cursor-pointer shrink-0"
                    >
                      {copiedKey === 'custom-domain-val' ? <Check className="w-3.5 h-3.5 text-[#41684e]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>Copy Domain</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Bento Grid snippet for index.html */}
        {activeTab === 'bento-grid' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#f9fafb] p-4 rounded-2xl border border-gray-200">
              <div>
                <h3 className="text-sm font-bold text-gray-900">All Bento Cards for index.html</h3>
                <p className="text-xs text-gray-500">
                  Ready to paste inside <code className="text-indigo-600 font-mono">&lt;main class="bento-grid"&gt;</code>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center bg-white rounded-xl p-1 border border-gray-200 text-xs">
                  <button
                    onClick={() => setColLayout('col-6')}
                    className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      colLayout === 'col-6' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    col-6 (Half)
                  </button>
                  <button
                    onClick={() => setColLayout('col-4')}
                    className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      colLayout === 'col-4' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    col-4 (1/3)
                  </button>
                </div>

                <button
                  onClick={() => handleCopy(allBentoCardsSnippet, 'allbento')}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-xs cursor-pointer"
                >
                  {copiedKey === 'allbento' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'allbento' ? 'Copied!' : 'Copy Bento Snippets'}</span>
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-2xl bg-[#f9fafb] border border-gray-200 text-xs font-mono text-gray-800 overflow-x-auto max-h-96 leading-relaxed shadow-xs">
              {allBentoCardsSnippet}
            </pre>
          </div>
        )}

        {/* Tab 3: Download standalone HTML files */}
        {activeTab === 'download-html' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#f9fafb] p-4 rounded-2xl border border-gray-200">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Download Standalone Project Files</h3>
                <p className="text-xs text-gray-500">
                  Each file is a complete, self-contained HTML page styled to match <code className="text-indigo-600">www.mjnyamdavaa.com</code> with gradient canvas, Plus Jakarta Sans, and bento cards.
                </p>
              </div>
              <button
                onClick={handleDownloadAllHtml}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-xs cursor-pointer shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download All {events.length} Files</span>
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
              {events.map((rec) => (
                <div
                  key={rec.id}
                  className="p-4 rounded-2xl bg-white border border-gray-200 flex items-center justify-between gap-3 hover:border-indigo-300 transition-all shadow-xs"
                >
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase font-bold text-indigo-600 block mb-0.5">
                      {rec.category}
                    </span>
                    <h4 className="text-xs font-bold text-gray-900 truncate">
                      {rec.title}
                    </h4>
                    <span className="text-[11px] font-mono text-gray-400 block">
                      {rec.filename}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      const html = generateStandaloneHtml(rec);
                      downloadHtmlFile(rec.filename, html);
                    }}
                    className="p-2 rounded-xl bg-gray-50 hover:bg-indigo-600 text-gray-600 hover:text-white border border-gray-200 transition-colors shrink-0 cursor-pointer"
                    title={`Download ${rec.filename}`}
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: JSON Backup */}
        {activeTab === 'json' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#f9fafb] p-4 rounded-2xl border border-gray-200">
              <div>
                <h3 className="text-sm font-bold text-gray-900">Full JSON Database Feed</h3>
                <p className="text-xs text-gray-500">
                  Export all {events.length} milestone records including STAR bullets, keywords, and HTML snippets.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopy(jsonString, 'jsonfeed')}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-all border border-gray-200 cursor-pointer flex items-center gap-1.5 shadow-xs"
                >
                  {copiedKey === 'jsonfeed' ? <Check className="w-3.5 h-3.5 text-[#41684e]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'jsonfeed' ? 'Copied' : 'Copy JSON'}</span>
                </button>
                <button
                  onClick={handleDownloadJson}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .json</span>
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-2xl bg-[#f9fafb] border border-gray-200 text-xs font-mono text-gray-800 overflow-x-auto max-h-96 leading-relaxed shadow-xs">
              {jsonString}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
};
