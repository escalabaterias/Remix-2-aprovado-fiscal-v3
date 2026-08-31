import React, { useState } from 'react';
import { Flashcard, Subject } from '../types';
import { Layers, RotateCcw, Check, Plus, Sparkles, Brain, Scale, Calendar, ChevronRight, X } from 'lucide-react';

interface FlashcardsViewProps {
  flashcards: Flashcard[];
  subjects: Subject[];
  activeAccountId: string;
  onReviewCard: (cardId: string, rating: 'Fácil' | 'Médio' | 'Difícil' | 'Errei') => void;
  onAddFlashcard: (card: Flashcard) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  flashcards,
  subjects,
  activeAccountId,
  onReviewCard,
  onAddFlashcard,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states for custom flashcard
  const [newSubjectId, setNewSubjectId] = useState(subjects[0]?.id || '');
  const [newTopicName, setNewTopicName] = useState('');
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newLegalRef, setNewLegalRef] = useState('');

  // Filter flashcards for active account
  const accountCards = flashcards.filter(
    (c) => (c.accountId === activeAccountId || !c.accountId) && (selectedSubject === 'all' || c.subjectId === selectedSubject)
  );

  const currentCard = accountCards[currentIndex] || accountCards[0];

  const handleRating = (rating: 'Fácil' | 'Médio' | 'Difícil' | 'Errei') => {
    if (!currentCard) return;
    onReviewCard(currentCard.id, rating);
    setIsFlipped(false);
    if (currentIndex < accountCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;

    const subj = subjects.find((s) => s.id === newSubjectId);
    const card: Flashcard = {
      id: `fc-user-${Date.now()}`,
      accountId: activeAccountId,
      subjectId: newSubjectId,
      subjectName: subj ? subj.name : 'Direito Tributário',
      topicName: newTopicName || 'Revisão Importante',
      front: newFront,
      back: newBack,
      legalReference: newLegalRef,
      difficulty: 'Médio',
      nextReviewDate: new Date().toISOString().split('T')[0],
      intervalDays: 1,
      repetitions: 0
    };

    onAddFlashcard(card);
    setIsModalOpen(false);
    setNewFront('');
    setNewBack('');
    setNewTopicName('');
    setNewLegalRef('');
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Bar with Filters and Add Card Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl">
        <div>
          <h2 className="text-base font-serif font-bold text-slate-100 flex items-center gap-2">
            <Brain className="w-5 h-5 text-amber-400" />
            Deck de Flashcards (Repetição Espaçada)
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {accountCards.length} cartões disponíveis para revisão na sua conta ativa.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedSubject}
            onChange={(e) => {
              setSelectedSubject(e.target.value);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
          >
            <option value="all">Todas as Matérias</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            Novo Flashcard
          </button>
        </div>
      </div>

      {/* Main Flashcard Interactive Stage */}
      {!currentCard ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
          <Layers className="w-12 h-12 text-amber-400 mx-auto opacity-80" />
          <h3 className="text-base font-bold text-slate-200">Não há flashcards nesta matéria.</h3>
          <p className="text-xs text-slate-400">Crie seu primeiro flashcard manualmente ou gere automaticamente a partir do banco de questões.</p>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          
          {/* Card Counter Badge */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-2">
            <span>Matéria: <strong className="text-amber-400">{currentCard.subjectName}</strong></span>
            <span>Cartão {currentIndex + 1} de {accountCards.length}</span>
          </div>

          {/* Flashcard Box with Flip */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="relative min-h-[320px] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-3xl p-8 shadow-2xl cursor-pointer flex flex-col justify-between transition-all transform active:scale-[0.99] group"
          >
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                {currentCard.topicName}
              </span>
              <span className="text-amber-400 flex items-center gap-1 group-hover:underline">
                <RotateCcw className="w-3.5 h-3.5" />
                Clique para Virar
              </span>
            </div>

            {/* Content (Front vs Back) */}
            <div className="py-6 my-auto text-center space-y-4">
              {!isFlipped ? (
                /* Front Side */
                <div className="space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400/80 block">Pergunta / Conceito</span>
                  <p className="text-lg sm:text-xl font-medium text-slate-100 leading-relaxed font-sans">
                    {currentCard.front}
                  </p>
                </div>
              ) : (
                /* Back Side */
                <div className="space-y-3 animate-fadeIn">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 block">Resposta & Fundamentação</span>
                  <p className="text-base sm:text-lg font-medium text-emerald-300 leading-relaxed font-sans whitespace-pre-line">
                    {currentCard.back}
                  </p>
                  {currentCard.legalReference && (
                    <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 inline-block">
                      <strong className="text-amber-400">Artigo/Súmula:</strong> {currentCard.legalReference}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="text-center text-[11px] text-slate-500 font-mono pt-3 border-t border-slate-800/80">
              {isFlipped ? 'Avalie a dificuldade para agendar a próxima revisão' : 'Tente lembrar da resposta antes de virar'}
            </div>
          </div>

          {/* Rating Buttons (Spaced Repetition Controls) */}
          {isFlipped && (
            <div className="grid grid-cols-4 gap-3 animate-fadeIn">
              <button
                onClick={() => handleRating('Errei')}
                className="p-3 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
              >
                <span>Errei</span>
                <span className="text-[10px] font-mono text-rose-400/80">Hoje</span>
              </button>

              <button
                onClick={() => handleRating('Difícil')}
                className="p-3 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
              >
                <span>Difícil</span>
                <span className="text-[10px] font-mono text-amber-400/80">1 dia</span>
              </button>

              <button
                onClick={() => handleRating('Médio')}
                className="p-3 rounded-2xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/30 text-blue-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
              >
                <span>Médio</span>
                <span className="text-[10px] font-mono text-blue-400/80">3 dias</span>
              </button>

              <button
                onClick={() => handleRating('Fácil')}
                className="p-3 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
              >
                <span>Fácil</span>
                <span className="text-[10px] font-mono text-emerald-400/80">7 dias</span>
              </button>
            </div>
          )}

        </div>
      )}

      {/* Modal to Add Custom Flashcard */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-400" />
                Criar Novo Flashcard
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCard} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Matéria</label>
                <select
                  value={newSubjectId}
                  onChange={(e) => setNewSubjectId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                >
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tópico ou Assunto</label>
                <input
                  type="text"
                  required
                  value={newTopicName}
                  onChange={(e) => setNewTopicName(e.target.value)}
                  placeholder="Ex: Artigo 150, VI, 'a' da CF/88 - Imunidade Recíproca"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Frente (Pergunta / Mnemônico)</label>
                <textarea
                  required
                  rows={3}
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  placeholder="Ex: Quais são as hipóteses de suspensão da exigibilidade do crédito tributário?"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Verso (Resposta Detalhada)</label>
                <textarea
                  required
                  rows={3}
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  placeholder="Ex: Mnemônico MODECOPA: Moratória, Depósito, Reclamações e Recursos, Medida Liminar..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Citação Legal / Súmula (Opcional)</label>
                <input
                  type="text"
                  value={newLegalRef}
                  onChange={(e) => setNewLegalRef(e.target.value)}
                  placeholder="Ex: Art. 151 do CTN"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-md shadow-amber-500/20"
                >
                  Salvar Flashcard
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
