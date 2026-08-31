import React from 'react';
import { AccountProfile } from '../types';
import { Shield, ChevronDown, Plus, Sparkles, Clock, Target, BarChart2, BookOpen, Layers, Award, Calendar } from 'lucide-react';

interface HeaderProps {
  accounts: AccountProfile[];
  activeAccountId: string;
  onSelectAccount: (id: string) => void;
  onOpenAccountModal: () => void;
  currentTab: string;
  onTabChange: (tab: string) => void;
  onOpenAiTutor: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  accounts,
  activeAccountId,
  onSelectAccount,
  onOpenAccountModal,
  currentTab,
  onTabChange,
  onOpenAiTutor
}) => {
  const activeAccount = accounts.find((a) => a.id === activeAccountId) || accounts[0];

  // Calculate days remaining to exam
  const calculateDaysLeft = (dateStr: string) => {
    if (!dateStr) return null;
    const target = new Date(dateStr).getTime();
    const now = new Date().getTime();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const daysLeft = activeAccount ? calculateDaysLeft(activeAccount.examDate) : null;
  const accuracyRate = activeAccount && activeAccount.totalQuestionsSolved > 0
    ? Math.round((activeAccount.totalCorrectQuestions / activeAccount.totalQuestionsSolved) * 100)
    : 0;

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-xl">
      {/* Top Banner with Account Switcher & Key Metrics */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-emerald-600 flex items-center justify-center shadow-lg shadow-amber-500/20 ring-1 ring-amber-400/30">
              <Shield className="w-6 h-6 text-slate-950 font-bold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-lg text-amber-400 tracking-tight">Aprovado Fiscal</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono font-semibold border border-amber-500/30">
                  CONTA 2
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Plataforma de Alta Performance para Concursos Fiscais
              </p>
            </div>
          </div>

          {/* Account Profile Switcher (The Core "Conta 2" feature) */}
          <div className="flex items-center gap-2">
            <div className="relative group">
              <div className="flex items-center gap-2 bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 rounded-xl p-1.5 pl-3 pr-2.5 transition-all cursor-pointer shadow-inner">
                <div className={`w-3 h-3 rounded-full ${activeAccount.avatarColor} ring-2 ring-slate-900 shadow-sm`} />
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-200 leading-tight">
                    {activeAccount.name}
                  </p>
                  <p className="text-[10px] text-amber-400/90 font-mono font-medium truncate max-w-[180px] sm:max-w-[240px]">
                    {activeAccount.targetExam}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 ml-1 group-hover:text-amber-400 transition-colors" />
              </div>

              {/* Account Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 hidden group-hover:block z-50 divide-y divide-slate-800/80">
                <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Alternar Conta / Foco de Estudos
                </div>
                <div className="py-1 space-y-1">
                  {accounts.map((acc) => {
                    const isSelected = acc.id === activeAccountId;
                    return (
                      <button
                        key={acc.id}
                        onClick={() => onSelectAccount(acc.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-amber-500/15 border border-amber-500/40 text-amber-300'
                            : 'hover:bg-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className={`w-2.5 h-2.5 rounded-full ${acc.avatarColor} flex-shrink-0`} />
                          <div className="min-w-0">
                            <p className="text-xs font-bold truncate">{acc.name}</p>
                            <p className="text-[10px] text-slate-400 truncate">{acc.targetBanca} • {acc.targetExam.split('-')[0]}</p>
                          </div>
                        </div>
                        {isSelected && (
                          <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded">
                            Ativa
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="pt-2 mt-1">
                  <button
                    onClick={onOpenAccountModal}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-amber-400 hover:bg-amber-500/10 flex items-center gap-2 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Gerenciar ou Adicionar Conta
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Metrics Badge */}
            {daysLeft !== null && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-800/60 border border-slate-700/60 rounded-xl text-xs">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-300">Prova:</span>
                <span className="font-mono font-bold text-amber-400">{daysLeft} dias</span>
              </div>
            )}

            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-800/60 border border-slate-700/60 rounded-xl text-xs">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-300">Acerto:</span>
              <span className="font-mono font-bold text-emerald-400">{accuracyRate}%</span>
            </div>

            {/* AI Tutor Trigger Button */}
            <button
              onClick={onOpenAiTutor}
              className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-md shadow-amber-500/20 transition-all transform active:scale-95"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span className="hidden sm:inline">Prof. Fiscal AI</span>
            </button>
          </div>
        </div>

        {/* Primary Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-2 border-t border-slate-800/60">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
            { id: 'questoes', label: 'Banco de Questões', icon: BookOpen },
            { id: 'simulado', label: 'Simulados', icon: Award },
            { id: 'flashcards', label: 'Flashcards', icon: Layers },
            { id: 'edital', label: 'Edital Verticalizado', icon: Target },
            { id: 'cronograma', label: 'Cronograma & Timer', icon: Clock }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
