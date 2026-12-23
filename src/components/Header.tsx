import React from 'react';
import { TargetRole, UserMode } from '../types';
import { 
  Sparkles, 
  HelpCircle, 
  TrendingUp, 
  Layers,
  FolderGit2,
  Wrench,
  Eye,
  Compass
} from 'lucide-react';

interface HeaderProps {
  eventCount: number;
  targetRole: TargetRole;
  onTargetRoleChange: (role: TargetRole) => void;
  userMode: UserMode;
  onUserModeChange: (mode: UserMode) => void;
  isUnlocked?: boolean;
  onLockStudio?: () => void;
  onOpenWelcome: () => void;
  onOpenStrategyGuide: () => void;
  onOpenSyncModal: () => void;
  onOpenAuditTab: () => void;
  activeView: 'events' | 'audit' | 'advisor';
  setActiveView: (view: 'events' | 'audit' | 'advisor') => void;
}

export const Header: React.FC<HeaderProps> = ({
  eventCount,
  targetRole,
  onTargetRoleChange,
  userMode,
  onUserModeChange,
  isUnlocked = false,
  onLockStudio,
  onOpenWelcome,
  onOpenStrategyGuide,
  onOpenSyncModal,
  activeView,
  setActiveView,
}) => {
  return (
    <header className="border-b border-gray-200 bg-white/90 backdrop-blur-md sticky top-0 z-40 transition-all shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
          
          {/* Logo and Domain Context */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-gray-900 tracking-tight font-sans">
                  FolioFlow
                </span>
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200">
                  AI Autopilot
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                <span>Syncing for:</span>
                <a 
                  href="https://www.mjnyamdavaa.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="font-mono text-indigo-600 font-semibold hover:underline bg-indigo-50/60 px-1.5 py-0.2 rounded border border-indigo-100"
                >
                  www.mjnyamdavaa.com
                </a>
                <span className="text-gray-300">•</span>
                <span className="text-[#2b4434] flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#41684e]"></span>
                  <span>Year-End Hire Goal</span>
                </span>
              </div>
            </div>
          </div>

          {/* Center Mode Switcher: MJ's Studio vs Recruiter View */}
          <div className="flex items-center bg-gray-100 p-1 rounded-2xl border border-gray-200 self-start lg:self-auto text-xs shadow-inner gap-1">
            <button
              onClick={() => onUserModeChange('creator')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                userMode === 'creator'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              title={isUnlocked ? "MJ's drafting studio unlocked" : "Protected studio (passcode required)"}
            >
              {isUnlocked ? (
                <Wrench className="w-3.5 h-3.5 text-indigo-600" />
              ) : (
                <Wrench className="w-3.5 h-3.5 text-indigo-400" />
              )}
              <span>MJ's Studio</span>
              {!isUnlocked && (
                <span className="text-[10px] bg-gray-200 text-gray-600 px-1 py-0.2 rounded font-mono">🔒</span>
              )}
            </button>

            <button
              onClick={() => onUserModeChange('recruiter')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                userMode === 'recruiter'
                  ? 'bg-[#2b4434] text-emerald-50 shadow-xs hover:bg-[#203628]'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
              title="Public showcase view tailored for recruiters and prospective employers"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Recruiter View (Public)</span>
            </button>

            {userMode === 'creator' && onLockStudio && (
              <button
                onClick={onLockStudio}
                className="px-2 py-1 rounded-lg text-[11px] text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
                title="Lock MJ's Studio"
              >
                Lock
              </button>
            )}
          </div>

          {/* Nav Tabs */}
          <div className="flex items-center bg-gray-100 p-1 rounded-2xl border border-gray-200 self-start lg:self-auto overflow-x-auto text-xs">
            <button
              onClick={() => setActiveView('events')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeView === 'events'
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Projects ({eventCount})</span>
            </button>
            <button
              onClick={() => setActiveView('audit')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeView === 'audit'
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
              <span>Recruiter Audit</span>
            </button>
            <button
              onClick={() => setActiveView('advisor')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeView === 'advisor'
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Career Advisor</span>
            </button>
          </div>

          {/* Target Role & Action buttons */}
          <div className="flex items-center flex-wrap gap-2">
            <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs">
              <span className="text-gray-500 font-medium">Role:</span>
              <select
                value={targetRole}
                onChange={(e) => onTargetRoleChange(e.target.value as TargetRole)}
                className="bg-transparent text-gray-900 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="Software Engineer">Software Engineer</option>
                <option value="IT Support & Systems Administrator">IT Support & Systems</option>
                <option value="Data & AI Specialist">Data & AI Specialist</option>
                <option value="Computational Designer">Computational Designer</option>
              </select>
            </div>

            <button
              onClick={onOpenWelcome}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-xs font-semibold transition-all shadow-xs cursor-pointer"
              title="Open Welcome Tour & Instructions"
            >
              <Compass className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Tour</span>
            </button>

            <button
              onClick={onOpenStrategyGuide}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-xs font-semibold transition-all shadow-xs cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">Why AI?</span>
            </button>

            {userMode === 'creator' && (
              <button
                onClick={onOpenSyncModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>GitHub Sync</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
