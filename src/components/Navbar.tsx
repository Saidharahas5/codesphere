import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  BookOpen,
  Mic,
  Code2,
  FolderGit2,
  CheckCircle2,
  X,
  Bot,
  Layers,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_JOB_ROLES } from '../data/jobRoles';
import { generateComprehensiveRoadmap } from '../data/roadmapGenerator';
import { RoleSearchModal } from './RoleSearchModal';

export const Navbar: React.FC = () => {
  const {
    profile,
    updateProfile,
    setRoadmap,
    activeTab,
    setActiveTab,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState(profile.targetRole);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [isRoleSearchOpen, setIsRoleSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Sync searchQuery with profile.targetRole
  useEffect(() => {
    setSearchQuery(profile.targetRole);
  }, [profile.targetRole]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredNavbarRoles = ALL_JOB_ROLES.filter((r) =>
    r.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const handleSelectRole = (role: string) => {
    updateProfile({ targetRole: role });
    setSearchQuery(role);
    const newRoadmap = generateComprehensiveRoadmap(role);
    setRoadmap(newRoadmap);
    setIsSearchDropdownOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredNavbarRoles.length > 0) {
      handleSelectRole(filteredNavbarRoles[0]);
    } else {
      setIsRoleSearchOpen(true);
      setIsSearchDropdownOpen(false);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Layers },
    { id: 'assessment', label: 'Skill Assessment', icon: BookOpen },
    { id: 'roadmap', label: 'Syllabus', icon: BookOpen },
    { id: 'chatbot', label: 'Gemini AI Mentor', icon: Bot, isSpecial: true },
    { id: 'interview', label: 'Mock Interview', icon: Mic },
    { id: 'coding', label: 'Coding Practice', icon: Code2 },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#050C40]/95 border-b border-[#38BDF8]/20 backdrop-blur-md transition-colors duration-200">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-3 text-left group shrink-0 cursor-pointer"
            >
              <div className="relative w-[60px] h-10 rounded-xl overflow-hidden bg-[#020636] shadow-xs border border-[#38BDF8]/40 transition-transform group-hover:scale-105 shrink-0">
                <img
                  src="/assets/aistudio/CodeSphere__Build_Your_Tech_Career_f33a7af7.png"
                  alt="CodeSphere logo"
                  className="max-w-none w-[204%] h-auto absolute left-1/2 -translate-x-1/2 -top-[11%] pointer-events-none select-none"
                />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-white">
                    Code<span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#A855F7] bg-clip-text text-transparent">Sphere</span>
                  </span>
                </div>
              </div>
            </button>

            {/* Role Search Input */}
            <div
              className="relative ml-2 sm:ml-5 w-48 sm:w-64 md:w-80"
              ref={searchContainerRef}
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <div className="relative w-full">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setIsSearchDropdownOpen(true);
                    }}
                    onFocus={() => setIsSearchDropdownOpen(true)}
                    placeholder="Search language or track (e.g. Python, Java)..."
                    className="w-full pl-8 sm:pl-9 pr-7 py-1.5 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-950/60 outline-hidden text-slate-900 dark:text-white transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 truncate"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setIsSearchDropdownOpen(true);
                      }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>

              {/* Live Search Suggestions Dropdown */}
              {isSearchDropdownOpen && (
                <div className="absolute left-0 right-0 mt-2 max-h-72 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 overflow-y-auto animate-in fade-in duration-100 divide-y divide-slate-100 dark:divide-slate-800">
                  <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center justify-between">
                    <span>Matching Tracks ({filteredNavbarRoles.length})</span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsRoleSearchOpen(true);
                        setIsSearchDropdownOpen(false);
                      }}
                      className="text-indigo-600 dark:text-indigo-400 hover:underline normal-case font-semibold text-[11px]"
                    >
                      All Tracks
                    </button>
                  </div>

                  {filteredNavbarRoles.length === 0 ? (
                    <div className="p-3 text-center text-xs text-slate-400 dark:text-slate-500">
                      No track matching &quot;{searchQuery}&quot;
                    </div>
                  ) : (
                    <div className="p-1 space-y-0.5">
                      {filteredNavbarRoles.slice(0, 10).map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => handleSelectRole(role)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                            profile.targetRole === role
                              ? 'bg-indigo-50 dark:bg-indigo-950/60 font-bold text-indigo-700 dark:text-indigo-300'
                              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="truncate pr-2">{role}</span>
                          {profile.targetRole === role && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Full Role Search Modal */}
          <RoleSearchModal
            isOpen={isRoleSearchOpen}
            onClose={() => setIsRoleSearchOpen(false)}
            onSelectRole={(role) => handleSelectRole(role)}
          />
        </div>

        {/* Tab Navigation Bar */}
        <div className="flex items-center gap-1 overflow-x-auto py-2 border-t border-slate-100 dark:border-slate-800/80 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] text-[#FFFFFF] shadow-xs shadow-[#38BDF8]/20'
                    : 'text-[#C7D8FA] hover:text-[#FFFFFF] hover:bg-[#38BDF8]/15'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FFFFFF]' : 'text-[#38BDF8]'}`} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
