import React, { useState, useEffect } from 'react';
import {
  X,
  User,
  Search,
  Code2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_PROGRAMMING_LANGUAGES } from '../data/programmingLanguages';
import { TargetRole, CompanyTier } from '../types';
import { RoleSearchModal } from './RoleSearchModal';

export const AuthModal: React.FC = () => {
  const { profile, updateProfile, isAuthModalOpen, setIsAuthModalOpen } = useApp();

  const [formData, setFormData] = useState({
    name: profile.name,
    college: profile.college,
    degree: profile.degree,
    branch: profile.branch,
    graduationYear: profile.graduationYear,
    targetRole: profile.targetRole,
    targetCompanyTier: profile.targetCompanyTier,
    skills: profile.skills.join(', '),
    dailyGoalMinutes: profile.dailyGoalMinutes,
  });

  const [isRoleSearchOpen, setIsRoleSearchOpen] = useState(false);

  useEffect(() => {
    setFormData({
      name: profile.name,
      college: profile.college,
      degree: profile.degree,
      branch: profile.branch,
      graduationYear: profile.graduationYear,
      targetRole: profile.targetRole,
      targetCompanyTier: profile.targetCompanyTier,
      skills: profile.skills.join(', '),
      dailyGoalMinutes: profile.dailyGoalMinutes,
    });
  }, [profile, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const targetLanguages: TargetRole[] = ALL_PROGRAMMING_LANGUAGES;

  const companyTiers: CompanyTier[] = [
    'Product & FAANG (Google, Amazon, Microsoft)',
    'High-Growth Tech Startups (Swiggy, Razorpay, Zomato)',
    'Service & Mass Recruiters (TCS NQT, Infosys, Wipro)',
    'Fintech & Banking (JPMorgan, Goldman Sachs)',
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const skillsArray = formData.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    updateProfile({
      name: formData.name,
      college: formData.college,
      degree: formData.degree,
      branch: formData.branch,
      graduationYear: formData.graduationYear,
      targetRole: formData.targetRole as TargetRole,
      targetCompanyTier: formData.targetCompanyTier as CompanyTier,
      skills: skillsArray.length > 0 ? skillsArray : profile.skills,
      dailyGoalMinutes: Number(formData.dailyGoalMinutes) || 90,
    });

    setIsAuthModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh] transition-colors">
        {/* Header */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                Student Profile Settings
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Configure your target programming language, college background, and study target
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-2 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Student Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">College / University</label>
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Degree</label>
                <input
                  type="text"
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Engineering Branch</label>
                <input
                  type="text"
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Graduation Batch</label>
                <select
                  value={formData.graduationYear}
                  onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                >
                  <option value="2025">2025 (Immediate Placement)</option>
                  <option value="2026">2026 (Upcoming Batch)</option>
                  <option value="2027">2027 (Pre-final Year)</option>
                  <option value="2028">2028 (Sophomore)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Daily Study Target</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="30"
                    max="360"
                    step="15"
                    value={formData.dailyGoalMinutes}
                    onChange={(e) => setFormData({ ...formData, dailyGoalMinutes: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                  />
                  <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">minutes / day</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Target Programming Language</label>
                <button
                  type="button"
                  onClick={() => setIsRoleSearchOpen(true)}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                >
                  <Search className="w-3 h-3" />
                  <span>Search Languages</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={formData.targetRole}
                  onChange={(e) => setFormData({ ...formData, targetRole: e.target.value as TargetRole })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-800 font-semibold text-slate-800 dark:text-slate-200"
                >
                  {!targetLanguages.includes(formData.targetRole) && (
                    <option value={formData.targetRole}>{formData.targetRole}</option>
                  )}
                  {targetLanguages.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setIsRoleSearchOpen(true)}
                  className="px-3 py-2 text-xs font-bold rounded-xl bg-indigo-50 dark:bg-indigo-950/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shrink-0 flex items-center gap-1 cursor-pointer"
                  title="Search from all programming languages"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Select</span>
                </button>
              </div>
            </div>

            <RoleSearchModal
              isOpen={isRoleSearchOpen}
              onClose={() => setIsRoleSearchOpen(false)}
              onSelectRole={(role) => setFormData({ ...formData, targetRole: role })}
            />

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Target Company Type</label>
              <select
                value={formData.targetCompanyTier}
                onChange={(e) => setFormData({ ...formData, targetCompanyTier: e.target.value as CompanyTier })}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              >
                {companyTiers.map((tier) => (
                  <option key={tier} value={tier}>
                    {tier}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Known Skills & Frameworks (Comma separated)
              </label>
              <input
                type="text"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                placeholder="e.g. Python, SQL, Git, Linux, Docker"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
              >
                Save & Update Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
