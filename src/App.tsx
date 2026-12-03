/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { Assessment } from './components/Assessment';
import { Roadmap } from './components/Roadmap';
import { MockInterview } from './components/MockInterview';
import { CodingPractice } from './components/CodingPractice';
import { Projects } from './components/Projects';
import { GeminiChatbot } from './components/GeminiChatbot';
import { AuthModal } from './components/AuthModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Bot } from 'lucide-react';

const scrollToTopInstant = () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    scrollToTopInstant();
  }, []);

  useEffect(() => {
    scrollToTopInstant();
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#03082E] text-[#FFFFFF] selection:bg-[#0EA5E9] selection:text-[#FFFFFF] relative transition-colors duration-200 overflow-x-clip">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Tab Area */}
      <main
        className={`flex-1 w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 ${
          activeTab === 'coding' ? 'max-w-[1440px] pt-4' : 'max-w-7xl pt-6'
        }`}
      >
        <AnimatePresence mode="wait" onExitComplete={scrollToTopInstant}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onAnimationStart={scrollToTopInstant}
          >
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'assessment' && <Assessment />}
            {activeTab === 'roadmap' && <Roadmap />}
            {activeTab === 'chatbot' && <GeminiChatbot />}
            {activeTab === 'interview' && <MockInterview />}
            {activeTab === 'coding' && <CodingPractice />}
            {activeTab === 'projects' && <Projects />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Gemini AI Chatbot Launcher Button (visible on other tabs) */}
      {activeTab !== 'chatbot' && (
        <button
          onClick={() => setActiveTab('chatbot')}
          className="fixed bottom-6 right-6 z-40 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] hover:brightness-110 text-[#FFFFFF] text-xs font-semibold shadow-xl shadow-[#0EA5E9]/25 hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2.5 border border-[#38BDF8]/50 cursor-pointer"
          title="Open Gemini AI Placement & Coding Mentor"
        >
          <div className="relative flex items-center justify-center">
            <Bot className="w-4 h-4 text-[#FFFFFF]" />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-emerald-300 rounded-full ring-2 ring-[#2563EB]"></span>
          </div>
          <span className="tracking-tight">Ask Gemini AI</span>
        </button>
      )}

      {/* Footer */}
      <footer className="bg-[#050C40]/95 border-t border-[#1A2F80] py-5 text-xs text-[#9BB4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="relative w-9 h-6 rounded-md overflow-hidden bg-[#020636] border border-[#38BDF8]/40 shrink-0">
              <img
                src="/assets/aistudio/CodeSphere__Build_Your_Tech_Career_f33a7af7.png"
                alt="CodeSphere logo"
                className="max-w-none w-[204%] h-auto absolute left-1/2 -translate-x-1/2 -top-[11%] pointer-events-none select-none"
              />
            </div>
            <span className="font-semibold text-white">CodeSphere</span>
          </div>

          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <button
              onClick={() => setActiveTab('roadmap')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              30-Day Syllabus
            </button>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <button
              onClick={() => setActiveTab('chatbot')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              AI Mentor
            </button>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <button
              onClick={() => setActiveTab('coding')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Code Sandbox
            </button>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
            <button
              onClick={() => setActiveTab('projects')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Capstone Projects
            </button>
          </div>
        </div>
      </footer>

      {/* Profile Settings Modal */}
      <AuthModal />
    </div>
  );
};

export function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MainContent />
      </AppProvider>
    </ErrorBoundary>
  );
}
export default App;
