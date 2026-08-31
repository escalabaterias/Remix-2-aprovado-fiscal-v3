import React, { useState } from 'react';
import { Question, Subject, Flashcard } from '../types';
import { BookOpen, CheckCircle2, XCircle, Sparkles, Filter, Plus, RotateCcw, AlertCircle, FileText, Scale, Share2 } from 'lucide-react';

interface QuestionBankViewProps {
  questions: Question[];
  subjects: Subject[];
  onAddFlashcard: (flashcard: Flashcard) => void;
  onAddCustomQuestion: (question: Question) => void;
  activeAccountId: string;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  questions,
  subjects,
  onAddFlashcard,
  onAddCustomQuestion,
  activeAccountId,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedBanca, setSelectedBanca] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [userAnswersMap, setUserAnswersMap] = useState<Record<string, { option: number; isCorrect: boolean }>>({});

  // AI Explanation State
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false);

  // Flashcard Created Toast State
  const [flashcardToast, setFlashcardToast] = useState<string | null>(null);

  // Filtered Questions list
  const filteredQuestions = questions.filter((q) => {
    if (selectedSubject !== 'all' && q.subjectId !== selectedSubject) return false;
    if (selectedBanca !== 'all' && q.banca !== selectedBanca) return false;
    if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
    return true;
  });

  const currentQuestion = filteredQuestions[currentIndex] || filteredQuestions[0];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    setIsAnswered(true);
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;
    setUserAnswersMap((prev) => ({
      ...prev,
      [currentQuestion.id]: { option: selectedOption, isCorrect }
    }));
  };

  const handleNextQuestion = () => {
    setAiExplanation(null);
    setIsAnswered(false);
    setSelectedOption(null);
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePreviousQuestion = () => {
    setAiExplanation(null);
    setIsAnswered(false);
    setSelectedOption(null);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Request AI Explanation from Server Route
  const handleRequestAiExplanation = async () => {
    if (!currentQuestion) return;
    setIsLoadingAi(true);
    try {
      const res = await fetch('/api/ai/explain-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          statement: currentQuestion.statement,
          options: currentQuestion.options,
          correctAnswerIndex: currentQuestion.correctAnswerIndex,
          selectedOptionIndex: selectedOption !== null ? selectedOption : undefined,
          legalBasis: currentQuestion.legalBasis,
          banca: currentQuestion.banca
        })
      });
      const data = await res.json();
      if (data.explanation) {
        setAiExplanation(data.explanation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingAi(false);
    }
  };

  // Generate Custom Question via Server Route
  const handleGenerateIneditaQuestion = async () => {
    setIsGeneratingQuestion(true);
    try {
      const selectedSubjObj = subjects.find(s => s.id === selectedSubject) || subjects[0];
      const res = await fetch('/api/ai/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectName: selectedSubjObj.name,
          topicName: 'Legislação & Prática Fiscal',
          banca: selectedBanca !== 'all' ? selectedBanca : 'FGV',
          difficulty: selectedDifficulty !== 'all' ? selectedDifficulty : 'Difícil'
        })
      });
      const data = await res.json();
      if (data && data.statement) {
        const newQuestion: Question = {
          id: `q-ai-${Date.now()}`,
          code: data.code || `INÉDITA-${Date.now()}`,
          subjectId: selectedSubjObj.id,
          subjectName: selectedSubjObj.name,
          topicName: 'Questão Inédita Gerada por IA',
          banca: (selectedBanca !== 'all' ? selectedBanca : 'FGV') as any,
          cargo: 'Auditor Fiscal do Estado / União',
          ano: 2026,
          difficulty: (selectedDifficulty !== 'all' ? selectedDifficulty : 'Difícil') as any,
          statement: data.statement,
          options: data.options || [],
          correctAnswerIndex: data.correctAnswerIndex || 0,
          explanation: data.explanation || '',
          legalBasis: data.legalBasis || ''
        };
        onAddCustomQuestion(newQuestion);
        setFlashcardToast('Nova questão inédita gerada com sucesso!');
        setTimeout(() => setFlashcardToast(null), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingQuestion(false);
    }
  };

  // Auto Create Flashcard from current question error
  const handleCreateFlashcard = () => {
    if (!currentQuestion) return;
    const newCard: Flashcard = {
      id: `fc-${Date.now()}`,
      accountId: activeAccountId,
      subjectId: currentQuestion.subjectId,
      subjectName: currentQuestion.subjectName,
      topicName: currentQuestion.topicName,
      front: `[${currentQuestion.banca}] ${currentQuestion.statement.substring(0, 160)}...`,
      back: `Gabarito: ${currentQuestion.options[currentQuestion.correctAnswerIndex]}\n\nExplicação: ${currentQuestion.explanation}`,
      legalReference: currentQuestion.legalBasis,
      difficulty: 'Médio',
      nextReviewDate: new Date().toISOString().split('T')[0],
      intervalDays: 1,
      repetitions: 0
    };
    onAddFlashcard(newCard);
    setFlashcardToast('Flashcard criado a partir desta questão e salvo na sua conta!');
    setTimeout(() => setFlashcardToast(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Toast Notification */}
      {flashcardToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-slate-950 font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          {flashcardToast}
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-serif font-bold text-slate-100">Filtros do Banco de Questões Fiscais</h2>
          </div>
          <button
            onClick={handleGenerateIneditaQuestion}
            disabled={isGeneratingQuestion}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md active:scale-95 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            {isGeneratingQuestion ? 'Gerando Questão Inédita...' : 'Gerar Questão Inédita com IA'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Matéria</label>
            <select
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setCurrentIndex(0);
                setIsAnswered(false);
                setSelectedOption(null);
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="all">Todas as Matérias</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Banca Examinadora</label>
            <select
              value={selectedBanca}
              onChange={(e) => {
                setSelectedBanca(e.target.value);
                setCurrentIndex(0);
                setIsAnswered(false);
                setSelectedOption(null);
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="all">Todas as Bancas (FGV, Cebraspe, Vunesp, FCC)</option>
              <option value="FGV">FGV</option>
              <option value="Cebraspe">Cebraspe</option>
              <option value="Vunesp">Vunesp</option>
              <option value="FCC">FCC</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Dificuldade</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => {
                setSelectedDifficulty(e.target.value);
                setCurrentIndex(0);
                setIsAnswered(false);
                setSelectedOption(null);
              }}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="all">Todas as Dificuldades</option>
              <option value="Fácil">Fácil</option>
              <option value="Média">Média</option>
              <option value="Difícil">Difícil</option>
              <option value="Muito Difícil">Muito Difícil</option>
            </select>
          </div>
        </div>
      </div>

      {/* Question Card Container */}
      {!currentQuestion ? (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-3">
          <AlertCircle className="w-12 h-12 text-amber-400 mx-auto opacity-80" />
          <h3 className="text-base font-bold text-slate-200">Nenhuma questão encontrada com esses filtros.</h3>
          <p className="text-xs text-slate-400">Tente alterar os filtros de banca ou matéria, ou gere uma questão inédita com IA.</p>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          
          {/* Question Metadata Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold">
                {currentQuestion.banca}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                {currentQuestion.ano}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300">
                {currentQuestion.subjectName}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300">
                {currentQuestion.difficulty}
              </span>
            </div>
            <div className="text-slate-400 font-bold">
              Questão {currentIndex + 1} de {filteredQuestions.length} ({currentQuestion.code})
            </div>
          </div>

          {/* Statement Text */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{currentQuestion.cargo}</p>
            <p className="text-sm sm:text-base text-slate-100 font-sans leading-relaxed whitespace-pre-line font-medium">
              {currentQuestion.statement}
            </p>
          </div>

          {/* Options list */}
          <div className="space-y-3 pt-2">
            {currentQuestion.options.map((optionText, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectIndex = idx === currentQuestion.correctAnswerIndex;
              
              let styleClasses = 'bg-slate-800/40 border-slate-800 hover:bg-slate-800 text-slate-200';
              if (isAnswered) {
                if (isCorrectIndex) {
                  styleClasses = 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-semibold shadow-md shadow-emerald-500/10';
                } else if (isSelected && !isCorrectIndex) {
                  styleClasses = 'bg-rose-500/20 border-rose-500/60 text-rose-300 font-semibold';
                } else {
                  styleClasses = 'bg-slate-800/20 border-slate-800/50 text-slate-500 opacity-60';
                }
              } else if (isSelected) {
                styleClasses = 'bg-amber-500/20 border-amber-500/60 text-amber-200 font-semibold ring-1 ring-amber-500/30';
              }

              return (
                <button
                  key={idx}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${styleClasses}`}
                >
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-mono font-bold text-xs flex-shrink-0 mt-0.5 ${
                    isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-xs sm:text-sm leading-relaxed flex-1">{optionText}</span>
                  {isAnswered && isCorrectIndex && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isSelected && !isCorrectIndex && (
                    <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Bar (Submit / Next) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePreviousQuestion}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-all"
              >
                &larr; Anterior
              </button>
              <button
                onClick={handleNextQuestion}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
              >
                Próxima &rarr;
              </button>
            </div>

            {!isAnswered ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 disabled:opacity-40 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
              >
                Responder Questão
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCreateFlashcard}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Criar Flashcard do Erro
                </button>
                <button
                  onClick={handleRequestAiExplanation}
                  disabled={isLoadingAi}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all flex items-center gap-1.5 shadow-md shadow-amber-500/20"
                >
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  {isLoadingAi ? 'Analisando com IA...' : 'Análise Aprofundada Prof. AI'}
                </button>
              </div>
            )}
          </div>

          {/* Commentary & Legal Basis Box */}
          {isAnswered && (
            <div className="mt-6 space-y-4 pt-6 border-t border-slate-800/80 animate-fadeIn">
              
              <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <FileText className="w-4 h-4" />
                  Gabarito Comentado e Fundamentação
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {currentQuestion.explanation}
                </p>
                {currentQuestion.legalBasis && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300 flex items-start gap-2">
                    <Scale className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[11px] uppercase font-bold text-amber-400">Base Legal & Súmulas:</strong>
                      {currentQuestion.legalBasis}
                    </div>
                  </div>
                )}
              </div>

              {/* AI Custom Detailed Explanation Output */}
              {aiExplanation && (
                <div className="bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/40 rounded-2xl p-5 space-y-3 shadow-xl">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 fill-amber-400" />
                    Análise do Prof. Fiscal AI
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line font-sans">
                    {aiExplanation}
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
};
