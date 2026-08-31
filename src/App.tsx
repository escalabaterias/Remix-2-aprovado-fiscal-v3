import React, { useState } from 'react';
import { Header } from './components/Header';
import { AccountProfileModal } from './components/AccountProfileModal';
import { DashboardView } from './components/DashboardView';
import { QuestionBankView } from './components/QuestionBankView';
import { FlashcardsView } from './components/FlashcardsView';
import { EditalVerticalizadoView } from './components/EditalVerticalizadoView';
import { CronogramaView } from './components/CronogramaView';
import { SimuladoView } from './components/SimuladoView';
import { CalculadoraFiscalView } from './components/CalculadoraFiscalView';
import { AiTutorDrawer } from './components/AiTutorDrawer';

import {
  INITIAL_ACCOUNTS,
  INITIAL_SUBJECTS,
  INITIAL_TOPICS,
  INITIAL_QUESTIONS,
  INITIAL_FLASHCARDS,
  INITIAL_SESSIONS,
  INITIAL_SIMULADOS
} from './data/initialData';

import { AccountProfile, Subject, Topic, Question, Flashcard, StudySession, Simulado, TopicReviewStatus } from './types';

export default function App() {
  const [accounts, setAccounts] = useState<AccountProfile[]>(INITIAL_ACCOUNTS);
  const [activeAccountId, setActiveAccountId] = useState<string>(INITIAL_ACCOUNTS[0].id);
  const [currentTab, setCurrentTab] = useState<string>('dashboard');

  const [subjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [topics, setTopics] = useState<Topic[]>(INITIAL_TOPICS);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(INITIAL_FLASHCARDS);
  const [sessions, setSessions] = useState<StudySession[]>(INITIAL_SESSIONS);
  const [simulados, setSimulados] = useState<Simulado[]>(INITIAL_SIMULADOS);

  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);

  const activeAccount = accounts.find((a) => a.id === activeAccountId) || accounts[0];

  // Handler to Save or Create Account
  const handleSaveAccount = (account: AccountProfile) => {
    setAccounts((prev) => {
      const exists = prev.some((a) => a.id === account.id);
      if (exists) {
        return prev.map((a) => (a.id === account.id ? account : a));
      }
      return [...prev, account];
    });
  };

  // Handler to Delete Account
  const handleDeleteAccount = (id: string) => {
    if (accounts.length <= 1) return;
    setAccounts((prev) => prev.filter((a) => a.id !== id));
    if (activeAccountId === id) {
      const remaining = accounts.filter((a) => a.id !== id);
      setActiveAccountId(remaining[0].id);
    }
  };

  // Handler for adding new Flashcard
  const handleAddFlashcard = (card: Flashcard) => {
    setFlashcards((prev) => [card, ...prev]);
  };

  // Handler for reviewing Flashcard
  const handleReviewCard = (cardId: string, rating: 'Fácil' | 'Médio' | 'Difícil' | 'Errei') => {
    setFlashcards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          let intervalDays = c.intervalDays || 1;
          if (rating === 'Fácil') intervalDays = Math.round(intervalDays * 2.5);
          else if (rating === 'Médio') intervalDays = Math.round(intervalDays * 1.5);
          else if (rating === 'Difícil') intervalDays = 1;
          else if (rating === 'Errei') intervalDays = 0;

          return {
            ...c,
            intervalDays,
            repetitions: c.repetitions + 1,
            lastReviewed: new Date().toISOString().split('T')[0]
          };
        }
        return c;
      })
    );
  };

  // Handler for adding custom/AI generated question
  const handleAddCustomQuestion = (question: Question) => {
    setQuestions((prev) => [question, ...prev]);
  };

  // Handler for adding study session from Stopwatch
  const handleSaveSession = (session: StudySession) => {
    setSessions((prev) => [session, ...prev]);

    // Update active account hours
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id === session.accountId) {
          const addedHours = Number((session.durationMinutes / 60).toFixed(1));
          return {
            ...acc,
            completedHours: acc.completedHours + addedHours,
            totalQuestionsSolved: acc.totalQuestionsSolved + session.questionsCount,
            totalCorrectQuestions: acc.totalCorrectQuestions + session.correctCount
          };
        }
        return acc;
      })
    );
  };

  // Handler for Topic Completion Toggle
  const handleToggleTopicComplete = (topicId: string) => {
    setTopics((prev) =>
      prev.map((t) => (t.id === topicId ? { ...t, completed: !t.completed } : t))
    );
  };

  // Handler for Topic Status Update
  const handleUpdateTopicStatus = (topicId: string, status: TopicReviewStatus) => {
    setTopics((prev) =>
      prev.map((t) => (t.id === topicId ? { ...t, reviewStatus: status, completed: status === 'mastered' ? true : t.completed } : t))
    );
  };

  // Handler for Topic Notes
  const handleSaveTopicNotes = (topicId: string, notes: string) => {
    setTopics((prev) =>
      prev.map((t) => (t.id === topicId ? { ...t, theoryNotes: notes } : t))
    );
  };

  // Handler for Simulado Completion
  const handleFinishSimulado = (simuladoId: string, scorePercent: number, userAnswers: Record<string, number>) => {
    setSimulados((prev) =>
      prev.map((s) =>
        s.id === simuladoId
          ? {
              ...s,
              scorePercent,
              userAnswers,
              completedAt: new Date().toISOString()
            }
          : s
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Header & Account Switcher */}
      <Header
        accounts={accounts}
        activeAccountId={activeAccountId}
        onSelectAccount={setActiveAccountId}
        onOpenAccountModal={() => setIsAccountModalOpen(true)}
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        onOpenAiTutor={() => setIsAiTutorOpen(true)}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentTab === 'dashboard' && (
          <DashboardView
            account={activeAccount}
            subjects={subjects}
            topics={topics}
            sessions={sessions}
            onNavigateTab={setCurrentTab}
            onOpenAiTutor={() => setIsAiTutorOpen(true)}
          />
        )}

        {currentTab === 'questoes' && (
          <QuestionBankView
            questions={questions}
            subjects={subjects}
            onAddFlashcard={handleAddFlashcard}
            onAddCustomQuestion={handleAddCustomQuestion}
            activeAccountId={activeAccountId}
          />
        )}

        {currentTab === 'simulado' && (
          <SimuladoView
            simulados={simulados}
            onFinishSimulado={handleFinishSimulado}
          />
        )}

        {currentTab === 'flashcards' && (
          <FlashcardsView
            flashcards={flashcards}
            subjects={subjects}
            activeAccountId={activeAccountId}
            onReviewCard={handleReviewCard}
            onAddFlashcard={handleAddFlashcard}
          />
        )}

        {currentTab === 'edital' && (
          <EditalVerticalizadoView
            subjects={subjects}
            topics={topics}
            onToggleTopicComplete={handleToggleTopicComplete}
            onUpdateTopicStatus={handleUpdateTopicStatus}
            onSaveTopicNotes={handleSaveTopicNotes}
          />
        )}

        {currentTab === 'cronograma' && (
          <CronogramaView
            subjects={subjects}
            activeAccountId={activeAccountId}
            onSaveSession={handleSaveSession}
            sessions={sessions}
          />
        )}

        {currentTab === 'calculadora' && (
          <CalculadoraFiscalView />
        )}
      </main>

      {/* Account Profile Management Modal */}
      <AccountProfileModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        accounts={accounts}
        activeAccountId={activeAccountId}
        onSaveAccount={handleSaveAccount}
        onDeleteAccount={handleDeleteAccount}
        onSelectAccount={setActiveAccountId}
      />

      {/* AI Tutor Drawer */}
      <AiTutorDrawer
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        activeAccount={activeAccount}
      />

      {/* Global Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/60 py-6 text-center text-xs text-slate-500 font-mono mt-auto">
        <p>Aprovado Fiscal - Conta 2 • Plataforma de Estudos para Concursos Fiscais & Contábeis</p>
      </footer>
    </div>
  );
}
