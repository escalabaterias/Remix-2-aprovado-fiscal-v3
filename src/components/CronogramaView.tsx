import React, { useState, useEffect } from 'react';
import { Subject, StudySession } from '../types';
import { Clock, Play, Pause, RotateCcw, Save, BookOpen, Award, CheckCircle2, Calendar } from 'lucide-react';

interface CronogramaViewProps {
  subjects: Subject[];
  activeAccountId: string;
  onSaveSession: (session: StudySession) => void;
  sessions: StudySession[];
}

export const CronogramaView: React.FC<CronogramaViewProps> = ({
  subjects,
  activeAccountId,
  onSaveSession,
  sessions,
}) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0]?.id || '');
  const [topicName, setTopicName] = useState('');
  const [sessionType, setSessionType] = useState<'teoria' | 'questoes' | 'revisao' | 'simulado'>('teoria');
  const [questionsCount, setQuestionsCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [notes, setNotes] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (totalSecs: number) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResetTimer = () => {
    setIsActive(false);
    setSeconds(0);
  };

  const handleSaveStudySession = () => {
    const mins = Math.max(1, Math.round(seconds / 60));
    const subj = subjects.find((s) => s.id === selectedSubjectId);

    const session: StudySession = {
      id: `sess-${Date.now()}`,
      accountId: activeAccountId,
      subjectId: selectedSubjectId,
      subjectName: subj ? subj.name : 'Geral',
      topicName: topicName || 'Estudo Geral',
      durationMinutes: mins,
      questionsCount,
      correctCount,
      notes,
      sessionType,
      timestamp: new Date().toISOString()
    };

    onSaveSession(session);
    handleResetTimer();
    setNotes('');
    setQuestionsCount(0);
    setCorrectCount(0);
    setTopicName('');
    setToastMessage(`Sessão de ${mins} min registrada com sucesso!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-slate-950 font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          {toastMessage}
        </div>
      )}

      {/* Timer Hero Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
              <Clock className="w-6 h-6 text-amber-400" />
              Cronômetro de Horas Líquidas
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Grave o tempo exato de estudo focado (sem distrações) para alimentar seu histórico.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Digital Clock Display */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-inner">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 block">
              Tempo Líquido Decorrido
            </span>
            <div className="text-5xl sm:text-6xl font-mono font-extrabold text-amber-400 tracking-wider">
              {formatTime(seconds)}
            </div>

            <div className="flex items-center justify-center gap-3">
              {!isActive ? (
                <button
                  onClick={() => setIsActive(true)}
                  className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                >
                  <Play className="w-5 h-5 fill-slate-950" />
                  Iniciar Estudo
                </button>
              ) : (
                <button
                  onClick={() => setIsActive(false)}
                  className="px-6 py-3 rounded-2xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-sm flex items-center gap-2 transition-all shadow-lg shadow-rose-500/20 active:scale-95"
                >
                  <Pause className="w-5 h-5 fill-slate-950" />
                  Pausar
                </button>
              )}

              <button
                onClick={handleResetTimer}
                className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Zerar Cronômetro"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Session Details Form */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Matéria</label>
              <select
                value={selectedSubjectId}
                onChange={(e) => setSelectedSubjectId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tipo de Estudo</label>
                <select
                  value={sessionType}
                  onChange={(e) => setSessionType(e.target.value as any)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="teoria">Teoria / PDF / Videoaula</option>
                  <option value="questoes">Bateria de Questões</option>
                  <option value="revisao">Revisão de Anotações</option>
                  <option value="simulado">Simulado Timed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tópico do Edital</label>
                <input
                  type="text"
                  value={topicName}
                  onChange={(e) => setTopicName(e.target.value)}
                  placeholder="Ex: Artigo 151 do CTN"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Questões Resolvidas</label>
                <input
                  type="number"
                  min="0"
                  value={questionsCount}
                  onChange={(e) => setQuestionsCount(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Questões Acertadas</label>
                <input
                  type="number"
                  min="0"
                  max={questionsCount}
                  value={correctCount}
                  onChange={(e) => setCorrectCount(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Anotações Rápida</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Reforçar estudo de alíquotas do ICMS..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              onClick={handleSaveStudySession}
              disabled={seconds < 5}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-40"
            >
              <Save className="w-4 h-4" />
              Salvar Sessão no Histórico
            </button>
          </div>

        </div>
      </div>

      {/* History Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-serif font-bold text-slate-100 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-amber-400" />
          Histórico de Sessões Registradas nesta Conta
        </h3>

        <div className="space-y-2">
          {sessions.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">Nenhuma sessão gravada ainda.</p>
          ) : (
            sessions.map((sess) => (
              <div
                key={sess.id}
                className="p-3.5 bg-slate-800/40 border border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-200">{sess.subjectName}</span>
                  <p className="text-slate-400">{sess.topicName}</p>
                </div>

                <div className="flex items-center gap-4 font-mono text-slate-300">
                  <span className="bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-xl border border-amber-500/20">
                    {sess.durationMinutes} min
                  </span>
                  {sess.questionsCount > 0 && (
                    <span>
                      {sess.correctCount}/{sess.questionsCount} ({Math.round((sess.correctCount / sess.questionsCount) * 100)}%)
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};
