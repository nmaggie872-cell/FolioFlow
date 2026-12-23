import React, { useState, useEffect } from 'react';
import { TargetRole, LifeEventRecord, EventCategory, UserMode } from './types';
import { initialSeedRecords } from './data/seedEvents';
import { InteractiveGradientCanvas } from './components/InteractiveGradientCanvas';
import { Header } from './components/Header';
import { WelcomeModal } from './components/WelcomeModal';
import { PasscodeModal } from './components/PasscodeModal';
import { RecruiterDossierHeader } from './components/RecruiterDossierHeader';
import { WhyAiGuide } from './components/WhyAiGuide';
import { EventLogger } from './components/EventLogger';
import { EventCard } from './components/EventCard';
import { PortfolioAuditView } from './components/PortfolioAuditView';
import { WebsiteSyncModal } from './components/WebsiteSyncModal';
import { AdvisorChat } from './components/AdvisorChat';
import { 
  Sparkles, 
  HelpCircle, 
  Search, 
  Layers, 
  GitBranch, 
  ShieldCheck, 
  FolderGit2,
  Eye,
  Wrench,
  Lock
} from 'lucide-react';

const LOCAL_STORAGE_KEY = 'folioflow_events_mjnyamdavaa_verified_v6';
const WELCOME_STORAGE_KEY = 'folioflow_has_seen_welcome_v2';
const UNLOCKED_SESSION_KEY = 'folioflow_creator_unlocked_v1';

export default function App() {
  const [events, setEvents] = useState<LifeEventRecord[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse saved events:', e);
    }
    return initialSeedRecords;
  });

  const [targetRole, setTargetRole] = useState<TargetRole>('Software Engineer');
  
  // Security & Passcode state (password: 050902)
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(UNLOCKED_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [isPasscodeModalOpen, setIsPasscodeModalOpen] = useState(false);

  // Default to recruiter view for visitors; or creator if MJ already entered passcode
  const [userMode, setUserMode] = useState<UserMode>(() => {
    try {
      return sessionStorage.getItem(UNLOCKED_SESSION_KEY) === 'true' ? 'creator' : 'recruiter';
    } catch {
      return 'recruiter';
    }
  });

  const [activeView, setActiveView] = useState<'events' | 'audit' | 'advisor'>('events');
  
  // Modals state
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(() => {
    try {
      return !localStorage.getItem(WELCOME_STORAGE_KEY);
    } catch {
      return true;
    }
  });
  const [isStrategyGuideOpen, setIsStrategyGuideOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  // Filter & Search states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(events));
    } catch (e) {
      console.error('Failed to save events:', e);
    }
  }, [events]);

  const handleCloseWelcome = () => {
    setIsWelcomeModalOpen(false);
    try {
      localStorage.setItem(WELCOME_STORAGE_KEY, 'true');
    } catch (e) {
      console.warn(e);
    }
  };

  const handleRequestCreatorMode = () => {
    if (isUnlocked) {
      setUserMode('creator');
    } else {
      setIsPasscodeModalOpen(true);
    }
  };

  const handlePasscodeSuccess = () => {
    setIsUnlocked(true);
    try {
      sessionStorage.setItem(UNLOCKED_SESSION_KEY, 'true');
    } catch (e) {
      console.warn(e);
    }
    setUserMode('creator');
  };

  const handleLockStudio = () => {
    setIsUnlocked(false);
    try {
      sessionStorage.removeItem(UNLOCKED_SESSION_KEY);
    } catch (e) {
      console.warn(e);
    }
    setUserMode('recruiter');
  };

  const handleRecordCreated = (newRecord: LifeEventRecord) => {
    setEvents((prev) => [newRecord, ...prev]);
  };

  const handleDeleteRecord = (id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const handleUpdateRecord = (updatedRecord: LifeEventRecord) => {
    setEvents((prev) => prev.map((e) => (e.id === updatedRecord.id ? updatedRecord : e)));
  };

  const handleResetToSeed = () => {
    if (confirm('Reset to initial verified credentials for MJ Nyamdavaa?')) {
      setEvents(initialSeedRecords);
    }
  };

  // Filtered events
  const filteredEvents = events.filter((e) => {
    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      e.title.toLowerCase().includes(q) ||
      (e.indexCardSummary && e.indexCardSummary.toLowerCase().includes(q)) ||
      (e.subtitle && e.subtitle.toLowerCase().includes(q)) ||
      (e.keywords && e.keywords.some((s) => s.toLowerCase().includes(q)));
    return matchesCategory && matchesSearch;
  });

  const categories = [
    'All',
    'Research & Design',
    'Certifications & Credentials',
    'Technical Projects & Code',
    'Campus & Work Experience',
    'Academic Labs & Coursework'
  ];

  return (
    <div className="relative min-h-screen bg-transparent text-gray-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Interactive mouse-moving gradient canvas from mjnyamdavaa.com */}
      <InteractiveGradientCanvas />

      {/* Top Navigation */}
      <Header
        eventCount={events.length}
        targetRole={targetRole}
        onTargetRoleChange={setTargetRole}
        userMode={userMode}
        onUserModeChange={(mode) => {
          if (mode === 'creator') {
            handleRequestCreatorMode();
          } else {
            setUserMode('recruiter');
          }
        }}
        isUnlocked={isUnlocked}
        onLockStudio={handleLockStudio}
        onOpenWelcome={() => setIsWelcomeModalOpen(true)}
        onOpenStrategyGuide={() => setIsStrategyGuideOpen(true)}
        onOpenSyncModal={() => setIsSyncModalOpen(true)}
        onOpenAuditTab={() => setActiveView('audit')}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main Container */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW MODE 1: PUBLIC RECRUITER SHOWCASE */}
        {userMode === 'recruiter' && (
          <RecruiterDossierHeader
            targetRole={targetRole}
            eventCount={events.length}
          />
        )}

        {/* VIEW MODE 2: CANDIDATE STUDIO (MJ's Creator Mode) */}
        {userMode === 'creator' && (
          <div className="mb-8 p-6 sm:p-8 rounded-[28px] bg-[#f9fafb]/90 backdrop-blur-xs border border-gray-200 shadow-xs hover:border-gray-300 transition-all">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
                    <Wrench className="w-3.5 h-3.5 text-indigo-600" />
                    <span>MJ's Creator Studio</span>
                  </div>
                  <button
                    onClick={() => setUserMode('recruiter')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ebf1ec] hover:bg-[#dfe9e1] text-[#2b4434] text-xs font-semibold border border-[#d2ded4] transition-colors cursor-pointer"
                    title="Switch to recruiter public showcase"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#41684e]" />
                    <span>View Public Recruiter Showcase →</span>
                  </button>
                </div>
                
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight font-sans">
                  Keep www.mjnyamdavaa.com Updated with Every Life Event.
                </h1>
                
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Updating your personal portfolio shouldn’t require 45 minutes of manual HTML coding. Voice memo or braindump notes right after completing any project, class lab, or milestone. Gemini compiles the <strong>exact Bento Card for index.html</strong>, the <strong>standalone project HTML file</strong>, and <strong>ATS resume bullets across 4 domain tracks</strong> ready for GitHub.
                </p>

                {/* 3 Core Rules Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#ebf1ec] border border-[#d2ded4] text-[#2b4434] font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#41684e]" />
                    Rule 1: Verifiable Scope (Zero fake metrics)
                  </span>
                  <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-indigo-600" />
                    Rule 2: Safe Asset Fallback
                  </span>
                  <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 font-semibold flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-purple-600" />
                    Rule 3: 4-Lens Resume Framing
                  </span>
                </div>
              </div>

              {/* Quick Metrics & Call to Action */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <div className="bg-white border border-gray-200 p-4 rounded-2xl flex items-center justify-between gap-5 shadow-xs">
                  <div>
                    <span className="text-xs text-gray-500 block font-medium">Logged Milestones:</span>
                    <span className="text-xl font-extrabold text-gray-900">{events.length} Verified Entries</span>
                  </div>
                  <button
                    onClick={() => setIsSyncModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <FolderGit2 className="w-4 h-4" />
                    <span>GitHub Sync →</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsStrategyGuideOpen(true)}
                    className="flex-1 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-xs font-semibold text-gray-700 hover:text-gray-900 transition-all cursor-pointer shadow-xs"
                  >
                    <HelpCircle className="w-4 h-4 text-indigo-600" />
                    <span>Why This AI Architecture?</span>
                  </button>

                  <button
                    onClick={handleLockStudio}
                    className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
                    title="Lock MJ's Studio"
                  >
                    <Lock className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* View 1: Event Stream & Ingestion */}
        {activeView === 'events' && (
          <div>
            {/* Event Ingestion Form (Only visible in Creator mode) */}
            {userMode === 'creator' && (
              <EventLogger
                onRecordCreated={handleRecordCreated}
              />
            )}

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              
              {/* Category Filters */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white text-gray-600 hover:text-gray-900 border border-gray-200 shadow-xs'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search and Reset */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search skills, titles, metrics..."
                    className="bg-white text-xs text-gray-900 placeholder-gray-400 pl-9 pr-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 shadow-xs w-48 sm:w-64"
                  />
                </div>

                {userMode === 'creator' && (
                  <button
                    onClick={handleResetToSeed}
                    className="text-xs text-gray-500 hover:text-gray-800 px-2 py-1 transition-colors cursor-pointer font-medium"
                    title="Reset to default seed examples"
                  >
                    Reset Verified
                  </button>
                )}
              </div>

            </div>

            {/* List of Event Cards */}
            {filteredEvents.length === 0 ? (
              <div className="bg-[#f9fafb] border border-gray-200 rounded-[28px] p-12 text-center text-gray-500 space-y-3">
                <Layers className="w-8 h-8 text-gray-400 mx-auto" />
                <h3 className="text-sm font-semibold text-gray-900">No events found matching your filter.</h3>
                <p className="text-xs text-gray-500">Try adjusting your search query or log a new milestone above.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredEvents.map((rec) => (
                  <EventCard
                    key={rec.id}
                    record={rec}
                    onDelete={handleDeleteRecord}
                    onUpdate={handleUpdateRecord}
                    userMode={userMode}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* View 2: Recruiter Bar Raiser Audit */}
        {activeView === 'audit' && (
          <PortfolioAuditView
            events={events}
            targetRole={targetRole}
          />
        )}

        {/* View 3: Career & Portfolio Advisor Chat */}
        {activeView === 'advisor' && (
          <AdvisorChat
            targetRole={targetRole}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200 bg-white/70 backdrop-blur-xs py-6 mt-12 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-medium">
            <span className="font-bold text-gray-800">FolioFlow</span>
            <span>• Built for MJ Nyamdavaa</span>
            <span className="text-gray-300">•</span>
            <a 
              href="https://www.mjnyamdavaa.com" 
              target="_blank" 
              rel="noreferrer" 
              className="text-indigo-600 font-mono font-semibold hover:underline"
            >
              www.mjnyamdavaa.com
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span>Target: Land a Tech Job by End of Year</span>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => setIsWelcomeModalOpen(true)}
              className="text-indigo-600 hover:underline font-semibold cursor-pointer"
            >
              First-Time User Tour
            </button>
            <span className="text-gray-300">•</span>
            {userMode === 'creator' ? (
              <button
                onClick={handleLockStudio}
                className="text-gray-500 hover:text-gray-800 font-semibold cursor-pointer"
              >
                Lock Studio
              </button>
            ) : (
              <button
                onClick={handleRequestCreatorMode}
                className="text-indigo-600 hover:underline font-semibold cursor-pointer"
              >
                MJ Login
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Passcode Security Modal (Code: 050902) */}
      <PasscodeModal
        isOpen={isPasscodeModalOpen}
        onClose={() => setIsPasscodeModalOpen(false)}
        onSuccess={handlePasscodeSuccess}
      />

      {/* Welcome Tour Modal */}
      <WelcomeModal
        isOpen={isWelcomeModalOpen}
        onClose={handleCloseWelcome}
        onSelectMode={(mode) => {
          if (mode === 'creator') {
            handleRequestCreatorMode();
          } else {
            setUserMode('recruiter');
          }
        }}
        currentMode={userMode}
      />

      {/* Strategic Explanation Modal */}
      <WhyAiGuide
        isOpen={isStrategyGuideOpen}
        onClose={() => setIsStrategyGuideOpen(false)}
      />

      {/* Code & Website Sync Modal */}
      <WebsiteSyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        events={events}
      />

    </div>
  );
}
