import React, { useState, useEffect } from 'react';
import { Simulado, Question } from '../types';
import { Award, Clock, CheckCircle2, XCircle, AlertCircle, Play, RotateCcw, BarChart2 } from 'lucide-react';

interface SimuladoViewProps {
  simulados: Simulado[];
  onFinishSimulado: (simuladoId: string, scorePercent: number, userAnswers: Record<string, number>) => void;
}

export const SimuladoView: React.FC<SimuladoViewProps> = ({
  simulados,
  onFinishSimulado,
}) => {
  const [activeSimulado, setActiveSimulado] = useState<Simulado | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [finalScore, setFinalScore] = useState<number | null>(null);

  useEffect(() => {
    let timer: any = null;
    if (activeSimulado && !isFinished && secondsLeft > 0) {
      timer = setInterval(() => {
        setSecondsLeft((s) => s - 1);
      }, 1000);
    } else if (secondsLeft === 0 && activeSimulado && !isFinished) {
      handleCompleteSimulado();
    }
    return () => clearInterval(timer);
  }, [activeSimulado, isFinished, secondsLeft]);

  const handleStartSimulado = (sim: Simulado) => {
    setActiveSimulado(sim);
    setUserAnswers({});
    setSecondsLeft(sim.timeLimitMinutes * 60);
    setIsFinished(false);
    setFinalScore(null);
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isFinished) return;
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleCompleteSimulado = () => {
    if (!activeSimulado) return;
    let correct = 0;
    activeSimulado.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswerIndex) {
        correct++;
      }
    });

    const score = Math.round((correct / activeSimulado.questions.length) * 100);
    setFinalScore(score);
    setIsFinished(true);
    onFinishSimulado(activeSimulado.id, score, userAnswers);
  };

  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-12">
      
      {!activeSimulado ? (
        /* List of Available Simulados */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
              <Award className="w-6 h-6 text-amber-400" />
              Simulados Inéditos e Diagnósticos
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Testes cronometrados com pontuação por blocos de matérias e relatórios de desempenho.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {simulados.map((sim) => (
              <div
                key={sim.id}
                className="bg-slate-800/40 border border-slate-800 hover:border-amber-500/40 p-6 rounded-3xl space-y-4 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      Banca {sim.banca}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {sim.timeLimitMinutes} min
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-100">{sim.title}</h3>
                  <p className="text-xs text-slate-400">{sim.totalQuestions} questões no padrão da banca examinadora.</p>
                </div>

                {sim.scorePercent !== undefined ? (
                  <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono">Último Resultado:</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">{sim.scorePercent}%</span>
                  </div>
                ) : null}

                <button
                  onClick={() => handleStartSimulado(sim)}
                  className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  Iniciar Simulado Timed
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Active Simulado Test Stage */
        <div className="space-y-6">
          
          {/* Top Bar with Timer */}
          <div className="sticky top-20 z-30 bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-100">{activeSimulado.title}</h3>
              <p className="text-xs text-slate-400 font-mono">
                {Object.keys(userAnswers).length} de {activeSimulado.questions.length} questões respondidas
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl text-center font-mono font-extrabold text-amber-400 text-base">
                {formatTime(secondsLeft)}
              </div>

              {!isFinished ? (
                <button
                  onClick={handleCompleteSimulado}
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20"
                >
                  Finalizar Prova
                </button>
              ) : (
                <button
                  onClick={() => setActiveSimulado(null)}
                  className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                >
                  Sair do Simulado
                </button>
              )}
            </div>
          </div>

          {/* Finished Score Card Banner */}
          {isFinished && finalScore !== null && (
            <div className="bg-gradient-to-br from-emerald-500/20 via-slate-900 to-slate-900 border border-emerald-500/40 rounded-3xl p-6 text-center space-y-3 shadow-2xl animate-fadeIn">
              <Award className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-slate-100">Simulado Concluído!</h3>
              <div className="text-4xl font-mono font-extrabold text-emerald-400">{finalScore}% de Acerto</div>
              <p className="text-xs text-slate-300">
                Abaixo está a correção detalhada de cada item para sua revisão pós-prova.
              </p>
            </div>
          )}

          {/* Questions list */}
          <div className="space-y-6">
            {activeSimulado.questions.map((q, qIdx) => {
              const selectedOpt = userAnswers[q.id];
              const isCorrect = selectedOpt === q.correctAnswerIndex;

              return (
                <div
                  key={q.id}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-slate-800 pb-3">
                    <span className="font-bold text-amber-400">Questão {qIdx + 1} ({q.subjectName})</span>
                    {isFinished && selectedOpt !== undefined && (
                      <span className={isCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                        {isCorrect ? 'ACERTOU' : 'ERROU'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                    {q.statement}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((optText, optIdx) => {
                      const isOptionSelected = selectedOpt === optIdx;
                      let optionClasses = 'bg-slate-800/40 border-slate-800 text-slate-200';

                      if (isFinished) {
                        if (optIdx === q.correctAnswerIndex) {
                          optionClasses = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 font-bold';
                        } else if (isOptionSelected && optIdx !== q.correctAnswerIndex) {
                          optionClasses = 'bg-rose-500/20 border-rose-500/50 text-rose-300 font-bold';
                        } else {
                          optionClasses = 'bg-slate-800/20 border-slate-800/50 text-slate-500 opacity-50';
                        }
                      } else if (isOptionSelected) {
                        optionClasses = 'bg-amber-500/20 border-amber-500/60 text-amber-200 font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isFinished}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`w-full text-left p-3.5 rounded-2xl border text-xs flex items-start gap-3 transition-all ${optionClasses}`}
                        >
                          <span className="font-mono font-bold">{String.fromCharCode(65 + optIdx)})</span>
                          <span>{optText}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isFinished && (
                    <div className="p-4 bg-slate-800/40 border border-slate-800 rounded-2xl text-xs space-y-2 mt-4">
                      <strong className="text-amber-400 uppercase tracking-wider text-[10px]">Comentário Oficial:</strong>
                      <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
                      {q.legalBasis && <p className="text-amber-300 font-mono text-[11px]">Base: {q.legalBasis}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
};
