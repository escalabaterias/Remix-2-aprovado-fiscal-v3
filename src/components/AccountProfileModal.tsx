import React, { useState } from 'react';
import { AccountProfile } from '../types';
import { X, Plus, Shield, Check, Trash2, Calendar, Target, Award } from 'lucide-react';

interface AccountProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  accounts: AccountProfile[];
  activeAccountId: string;
  onSaveAccount: (account: AccountProfile) => void;
  onDeleteAccount: (id: string) => void;
  onSelectAccount: (id: string) => void;
}

const AVATAR_COLORS = [
  'bg-emerald-600',
  'bg-amber-600',
  'bg-blue-600',
  'bg-purple-600',
  'bg-rose-600',
  'bg-cyan-600',
  'bg-indigo-600'
];

export const AccountProfileModal: React.FC<AccountProfileModalProps> = ({
  isOpen,
  onClose,
  accounts,
  activeAccountId,
  onSaveAccount,
  onDeleteAccount,
  onSelectAccount,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [targetExam, setTargetExam] = useState('');
  const [targetBanca, setTargetBanca] = useState<'FGV' | 'Cebraspe' | 'Vunesp' | 'FCC' | 'Outra'>('FGV');
  const [examDate, setExamDate] = useState('');
  const [weeklyHoursGoal, setWeeklyHoursGoal] = useState(25);
  const [avatarColor, setAvatarColor] = useState('bg-emerald-600');

  if (!isOpen) return null;

  const handleStartNew = () => {
    const newIndex = accounts.length + 1;
    setEditingId('new');
    setName(`Conta ${newIndex}: Auditor SEFAZ/RFB`);
    setShortCode(`C${newIndex}`);
    setTargetExam('Auditor Fiscal de Tributos');
    setTargetBanca('FGV');
    setExamDate('2027-01-01');
    setWeeklyHoursGoal(30);
    setAvatarColor(AVATAR_COLORS[(newIndex - 1) % AVATAR_COLORS.length]);
  };

  const handleStartEdit = (acc: AccountProfile) => {
    setEditingId(acc.id);
    setName(acc.name);
    setShortCode(acc.shortCode);
    setTargetExam(acc.targetExam);
    setTargetBanca(acc.targetBanca);
    setExamDate(acc.examDate);
    setWeeklyHoursGoal(acc.weeklyHoursGoal);
    setAvatarColor(acc.avatarColor);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !targetExam.trim()) return;

    const updatedAccount: AccountProfile = {
      id: editingId === 'new' ? `acc-conta-${Date.now()}` : (editingId || `acc-${Date.now()}`),
      name,
      shortCode: shortCode || name.substring(0, 2).toUpperCase(),
      avatarColor,
      targetExam,
      targetBanca,
      examDate,
      weeklyHoursGoal,
      totalHoursGoal: 600,
      completedHours: editingId === 'new' ? 0 : (accounts.find(a => a.id === editingId)?.completedHours || 0),
      totalQuestionsSolved: editingId === 'new' ? 0 : (accounts.find(a => a.id === editingId)?.totalQuestionsSolved || 0),
      totalCorrectQuestions: editingId === 'new' ? 0 : (accounts.find(a => a.id === editingId)?.totalCorrectQuestions || 0)
    };

    onSaveAccount(updatedAccount);
    if (editingId === 'new') {
      onSelectAccount(updatedAccount.id);
    }
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-serif font-bold text-slate-100">Gerenciador de Contas ("Conta 2")</h2>
              <p className="text-xs text-slate-400">Gerencie múltiplos perfis e metas de estudo para diferentes concursos fiscais.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
          {editingId ? (
            /* Form to edit or create account */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between bg-slate-800/40 p-3 rounded-2xl border border-slate-800">
                <span className="text-xs font-bold text-amber-400">
                  {editingId === 'new' ? 'Criar Nova Conta de Estudo' : 'Editar Dados da Conta'}
                </span>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="text-xs text-slate-400 hover:text-slate-200"
                >
                  Voltar à lista
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Nome da Conta (ex: Conta 1 / Conta 2)</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Conta 2: Auditor Receita Federal"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Edital / Cargo Alvo</label>
                <input
                  type="text"
                  required
                  value={targetExam}
                  onChange={(e) => setTargetExam(e.target.value)}
                  placeholder="Ex: Receita Federal - Auditor Fiscal (AFRFB)"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Banca Examinadora</label>
                  <select
                    value={targetBanca}
                    onChange={(e) => setTargetBanca(e.target.value as any)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  >
                    <option value="FGV">FGV (Fundação Getulio Vargas)</option>
                    <option value="Cebraspe">Cebraspe / CESPE</option>
                    <option value="Vunesp">Vunesp</option>
                    <option value="FCC">FCC (Fundação Carlos Chagas)</option>
                    <option value="Outra">Outra Banca</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Data Provável da Prova</label>
                  <input
                    type="date"
                    required
                    value={examDate}
                    onChange={(e) => setExamDate(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Meta Semanal de Horas Líquidas</label>
                  <input
                    type="number"
                    min="5"
                    max="80"
                    value={weeklyHoursGoal}
                    onChange={(e) => setWeeklyHoursGoal(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Cor do Perfil</label>
                  <div className="flex items-center gap-2 pt-1">
                    {AVATAR_COLORS.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setAvatarColor(col)}
                        className={`w-7 h-7 rounded-full ${col} transition-all flex items-center justify-center ${
                          avatarColor === col ? 'ring-2 ring-amber-400 ring-offset-2 ring-offset-slate-900 scale-110' : 'opacity-80 hover:opacity-100'
                        }`}
                      >
                        {avatarColor === col && <Check className="w-4 h-4 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-lg shadow-amber-500/20"
                >
                  Salvar Conta
                </button>
              </div>
            </form>
          ) : (
            /* Accounts List */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Contas Cadastradas</span>
                <button
                  onClick={handleStartNew}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Criar Nova Conta
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {accounts.map((acc) => {
                  const isActive = acc.id === activeAccountId;
                  return (
                    <div
                      key={acc.id}
                      className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                        isActive
                          ? 'bg-amber-500/10 border-amber-500/40 shadow-lg shadow-amber-500/5'
                          : 'bg-slate-800/40 border-slate-800 hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className={`w-10 h-10 rounded-2xl ${acc.avatarColor} flex items-center justify-center font-bold text-white text-sm shadow-md mt-0.5`}>
                          {acc.shortCode}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-slate-100">{acc.name}</h3>
                            {isActive && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                                Selecionada
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-amber-400/90 font-medium mt-0.5">{acc.targetExam}</p>
                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-2">
                            <span className="flex items-center gap-1">
                              <Award className="w-3.5 h-3.5 text-amber-400" />
                              Banca {acc.targetBanca}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-blue-400" />
                              {acc.examDate}
                            </span>
                            <span className="flex items-center gap-1">
                              <Target className="w-3.5 h-3.5 text-emerald-400" />
                              {acc.weeklyHoursGoal}h/semana
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        {!isActive && (
                          <button
                            onClick={() => {
                              onSelectAccount(acc.id);
                              onClose();
                            }}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                          >
                            Ativar
                          </button>
                        )}
                        <button
                          onClick={() => handleStartEdit(acc)}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700"
                        >
                          Editar
                        </button>
                        {accounts.length > 1 && (
                          <button
                            onClick={() => onDeleteAccount(acc.id)}
                            className="p-1.5 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                            title="Excluir Conta"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
