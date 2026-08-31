import React from 'react';
import { AccountProfile, Subject, Topic, StudySession } from '../types';
import { Calendar, Award, Clock, BookOpen, Layers, Sparkles, CheckCircle2, TrendingUp, AlertTriangle, Play, ChevronRight, Target } from 'lucide-react';

interface DashboardViewProps {
  account: AccountProfile;
  subjects: Subject[];
  topics: Topic[];
  sessions: StudySession[];
  onNavigateTab: (tab: string) => void;
  onOpenAiTutor: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  account,
  subjects,
  topics,
  sessions,
  onNavigateTab,
  onOpenAiTutor,
}) => {
  // Days left
  const calculateDaysLeft = (dateStr: string) => {
    if (!dateStr) return 0;
    const target = new Date(dateStr).getTime();
    const now = new Date().getTime();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const daysLeft = calculateDaysLeft(account.examDate);
  const accuracyRate = account.totalQuestionsSolved > 0
    ? Math.round((account.totalCorrectQuestions / account.totalQuestionsSolved) * 100)
    : 0;

  // Filter topics for current account or overall
  const completedTopics = topics.filter((t) => t.completed).length;
  const totalTopics = topics.length || 1;
  const syllabusProgress = Math.round((completedTopics / totalTopics) * 100);

  // Recent sessions for this account
  const accountSessions = sessions
    .filter((s) => s.accountId === account.id || !s.accountId)
    .slice(0, 5);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <span className={`w-2 h-2 rounded-full ${account.avatarColor}`} />
              {account.name}
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-100 tracking-tight">
              Foco no Edital: <span className="text-amber-400">{account.targetExam}</span>
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              Bem-vindo ao seu painel estratégico. Acompanhe a evolução do seu rendimento por matéria, controle suas horas líquidas e treine com o banco de questões focado na banca <strong className="text-slate-200">{account.targetBanca}</strong>.
            </p>
          </div>

          {/* Countdown Clock Box */}
          <div className="flex-shrink-0 bg-slate-950/80 border border-slate-800 rounded-2xl p-4 sm:p-5 text-center min-w-[200px] shadow-inner">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
              Contagem Regressiva
            </span>
            <div className="text-4xl font-mono font-extrabold text-amber-400">
              {daysLeft} <span className="text-sm font-sans font-normal text-slate-400">dias</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              {account.examDate ? new Date(account.examDate).toLocaleDateString('pt-BR') : 'Data a definir'}
            </p>
          </div>
        </div>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Taxa de Acerto */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Taxa de Acerto Global</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-mono font-bold text-emerald-400">{accuracyRate}%</span>
            <span className="text-xs text-slate-400 font-medium">({account.totalCorrectQuestions}/{account.totalQuestionsSolved})</span>
          </div>
          <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${accuracyRate}%` }} />
          </div>
        </div>

        {/* Metric 2: Horas Estudadas */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Horas Acumuladas</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-mono font-bold text-amber-400">{account.completedHours}h</span>
            <span className="text-xs text-slate-400 font-medium">/ meta {account.totalHoursGoal}h</span>
          </div>
          <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded-full transition-all"
              style={{ width: `${Math.min(100, Math.round((account.completedHours / account.totalHoursGoal) * 100))}%` }}
            />
          </div>
        </div>

        {/* Metric 3: Edital Cumprido */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cobertura do Edital</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-mono font-bold text-blue-400">{syllabusProgress}%</span>
            <span className="text-xs text-slate-400 font-medium">({completedTopics}/{totalTopics} tópicos)</span>
          </div>
          <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full transition-all" style={{ width: `${syllabusProgress}%` }} />
          </div>
        </div>

        {/* Metric 4: Meta Semanal */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Meta Semanal</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-mono font-bold text-purple-400">{account.weeklyHoursGoal}h</span>
            <span className="text-xs text-emerald-400 font-medium">Líquidas</span>
          </div>
          <p className="mt-3 text-[11px] text-slate-400">
            Ritmo planejado: ~{(account.weeklyHoursGoal / 7).toFixed(1)}h/dia de estudo.
          </p>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <button
          onClick={() => onNavigateTab('questoes')}
          className="group text-left bg-gradient-to-br from-slate-900 to-slate-900/80 hover:from-slate-800 hover:to-slate-800/90 border border-slate-800 hover:border-amber-500/40 p-5 rounded-2xl transition-all shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center justify-between">
            Banco de Questões
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">Pratique questões com comentários detalhados da FGV/Cebraspe.</p>
        </button>

        <button
          onClick={() => onNavigateTab('flashcards')}
          className="group text-left bg-gradient-to-br from-slate-900 to-slate-900/80 hover:from-slate-800 hover:to-slate-800/90 border border-slate-800 hover:border-emerald-500/40 p-5 rounded-2xl transition-all shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center justify-between">
            Revisar Flashcards
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">Repetição espaçada Anki para memorizar artigos e fórmulas.</p>
        </button>

        <button
          onClick={() => onNavigateTab('cronograma')}
          className="group text-left bg-gradient-to-br from-slate-900 to-slate-900/80 hover:from-slate-800 hover:to-slate-800/90 border border-slate-800 hover:border-blue-500/40 p-5 rounded-2xl transition-all shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-100 flex items-center justify-between">
            Timer & Cronograma
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
          </h3>
          <p className="text-xs text-slate-400 mt-1">Grave suas sessões de estudo de horas líquidas em tempo real.</p>
        </button>

        <button
          onClick={onOpenAiTutor}
          className="group text-left bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-slate-900 border border-amber-500/30 hover:border-amber-500 p-5 rounded-2xl transition-all shadow-md"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg shadow-amber-500/20">
            <Sparkles className="w-5 h-5 fill-slate-950" />
          </div>
          <h3 className="text-sm font-bold text-amber-300 flex items-center justify-between">
            Prof. Fiscal AI
            <ChevronRight className="w-4 h-4 text-amber-400" />
          </h3>
          <p className="text-xs text-slate-300 mt-1">Tire dúvidas de contabilidade, LICC e Código Tributário Nacional.</p>
        </button>
      </div>

      {/* Main Content Grid: Performance by Subject & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Performance by Subject Cards */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-base font-serif font-bold text-slate-100">Desempenho por Matéria no Edital</h2>
              <p className="text-xs text-slate-400">Rendimento percentual de acertos nas questões e peso no edital</p>
            </div>
            <button
              onClick={() => onNavigateTab('edital')}
              className="text-xs font-semibold text-amber-400 hover:underline flex items-center gap-1"
            >
              Ver edital verticalizado completo &rarr;
            </button>
          </div>

          <div className="space-y-3 pt-2">
            {subjects.map((subj) => {
              // Calculate topic stats for this subject
              const subjTopics = topics.filter((t) => t.subjectId === subj.id);
              const totalAttempted = subjTopics.reduce((acc, t) => acc + t.questionsAttempted, 0);
              const totalCorrect = subjTopics.reduce((acc, t) => acc + t.questionsCorrect, 0);
              const subjAccuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 75;

              return (
                <div
                  key={subj.id}
                  className="bg-slate-800/40 border border-slate-800 p-3.5 rounded-2xl hover:bg-slate-800/70 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: subj.color }}
                      />
                      <span className="text-xs font-bold text-slate-200 truncate">{subj.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                        Peso {subj.weight}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{subj.description}</p>
                  </div>

                  <div className="flex items-center gap-4 sm:w-48">
                    <div className="flex-1">
                      <div className="flex justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Acerto</span>
                        <span className={subjAccuracy >= 80 ? 'text-emerald-400 font-bold' : subjAccuracy >= 70 ? 'text-amber-400 font-bold' : 'text-rose-400 font-bold'}>
                          {subjAccuracy}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${subjAccuracy}%`,
                            backgroundColor: subjAccuracy >= 80 ? '#10b981' : subjAccuracy >= 70 ? '#f59e0b' : '#f43f5e'
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity Log Feed */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
            <h2 className="text-base font-serif font-bold text-slate-100">Últimas Sessões de Estudo</h2>
            <button
              onClick={() => onNavigateTab('cronograma')}
              className="text-xs text-amber-400 hover:underline"
            >
              Registrar
            </button>
          </div>

          <div className="space-y-3">
            {accountSessions.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">Nenhuma sessão registrada nesta conta ainda.</p>
            ) : (
              accountSessions.map((session) => (
                <div
                  key={session.id}
                  className="p-3 bg-slate-800/40 border border-slate-800 rounded-2xl space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">{session.subjectName}</span>
                    <span className="font-mono text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                      {session.durationMinutes} min
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">{session.topicName}</p>
                  {session.questionsCount > 0 && (
                    <div className="flex items-center justify-between text-[11px] pt-1 text-slate-400 font-mono">
                      <span>Questões: {session.correctCount}/{session.questionsCount} acertos</span>
                      <span className="text-emerald-400 font-bold">
                        {Math.round((session.correctCount / session.questionsCount) * 100)}%
                      </span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
