import React, { useState } from 'react';
import { Subject, Topic, TopicReviewStatus } from '../types';
import { Target, CheckCircle2, Circle, Clock, Award, BookOpen, ChevronDown, ChevronUp, Edit3 } from 'lucide-react';

interface EditalVerticalizadoViewProps {
  subjects: Subject[];
  topics: Topic[];
  onToggleTopicComplete: (topicId: string) => void;
  onUpdateTopicStatus: (topicId: string, status: TopicReviewStatus) => void;
  onSaveTopicNotes: (topicId: string, notes: string) => void;
}

const REVIEW_STATUS_LABELS: Record<TopicReviewStatus, { label: string; bg: string; text: string }> = {
  none: { label: 'Não Iniciado', bg: 'bg-slate-800', text: 'text-slate-400' },
  rev_24h: { label: 'Revisão 24h', bg: 'bg-blue-500/20', text: 'text-blue-300' },
  rev_7d: { label: 'Revisão 7d', bg: 'bg-purple-500/20', text: 'text-purple-300' },
  rev_30d: { label: 'Revisão 30d', bg: 'bg-amber-500/20', text: 'text-amber-300' },
  mastered: { label: 'Dominado', bg: 'bg-emerald-500/20', text: 'text-emerald-300' }
};

export const EditalVerticalizadoView: React.FC<EditalVerticalizadoViewProps> = ({
  subjects,
  topics,
  onToggleTopicComplete,
  onUpdateTopicStatus,
  onSaveTopicNotes,
}) => {
  const [expandedSubject, setExpandedSubject] = useState<string | null>(subjects[0]?.id || null);
  const [editingNotesTopicId, setEditingNotesTopicId] = useState<string | null>(null);
  const [notesText, setNotesText] = useState('');

  const totalTopics = topics.length || 1;
  const completedTopics = topics.filter((t) => t.completed).length;
  const globalProgress = Math.round((completedTopics / totalTopics) * 100);

  const handleOpenNotes = (topic: Topic) => {
    setEditingNotesTopicId(topic.id);
    setNotesText(topic.theoryNotes || '');
  };

  const handleSaveNotes = () => {
    if (editingNotesTopicId) {
      onSaveTopicNotes(editingNotesTopicId, notesText);
      setEditingNotesTopicId(null);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Overview Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
              <Target className="w-6 h-6 text-amber-400" />
              Edital Verticalizado Fiscal
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Acompanhe tópico por tópico o avanço da teoria, ciclos de revisão e desempenho em questões.
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 px-5 py-3 rounded-2xl text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Progresso Global do Edital</span>
            <span className="text-2xl font-mono font-extrabold text-amber-400">{globalProgress}%</span>
            <span className="text-xs text-slate-400 block font-mono">({completedTopics}/{totalTopics} tópicos concluídos)</span>
          </div>
        </div>

        <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${globalProgress}%` }}
          />
        </div>
      </div>

      {/* Accordion list of Subjects */}
      <div className="space-y-4">
        {subjects.map((subj) => {
          const subjTopics = topics.filter((t) => t.subjectId === subj.id);
          const subjCompleted = subjTopics.filter((t) => t.completed).length;
          const subjPercent = subjTopics.length > 0 ? Math.round((subjCompleted / subjTopics.length) * 100) : 0;
          const isExpanded = expandedSubject === subj.id;

          return (
            <div
              key={subj.id}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl transition-all"
            >
              {/* Subject Header Toggle */}
              <div
                onClick={() => setExpandedSubject(isExpanded ? null : subj.id)}
                className="p-5 bg-slate-900/80 hover:bg-slate-800/60 cursor-pointer flex items-center justify-between gap-4 transition-colors select-none"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-3.5 h-3.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: subj.color }}
                  />
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-slate-100 truncate">{subj.name}</h3>
                    <p className="text-xs text-slate-400 font-mono">
                      {subjCompleted} de {subjTopics.length} tópicos cobertos ({subjPercent}%)
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden sm:block w-32 bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${subjPercent}%`, backgroundColor: subj.color }}
                    />
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-amber-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Topics Grid */}
              {isExpanded && (
                <div className="p-5 border-t border-slate-800/80 space-y-3 bg-slate-950/40 animate-fadeIn">
                  {subjTopics.length === 0 ? (
                    <p className="text-xs text-slate-500 py-3 text-center">Nenhum tópico cadastrado nesta matéria.</p>
                  ) : (
                    subjTopics.map((topic) => {
                      const statusInfo = REVIEW_STATUS_LABELS[topic.reviewStatus];
                      return (
                        <div
                          key={topic.id}
                          className="p-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                        >
                          <div className="flex items-start gap-3">
                            <button
                              onClick={() => onToggleTopicComplete(topic.id)}
                              className="mt-0.5 text-slate-400 hover:text-amber-400 transition-colors"
                            >
                              {topic.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-600" />
                              )}
                            </button>
                            <div>
                              <p className={`text-xs sm:text-sm font-semibold ${topic.completed ? 'text-slate-100 line-through opacity-80' : 'text-slate-200'}`}>
                                {topic.name}
                              </p>
                              {topic.theoryNotes && (
                                <p className="text-[11px] text-amber-300/90 italic mt-1 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20 inline-block">
                                  Nota: {topic.theoryNotes}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-auto">
                            {/* Status Selector */}
                            <select
                              value={topic.reviewStatus}
                              onChange={(e) => onUpdateTopicStatus(topic.id, e.target.value as TopicReviewStatus)}
                              className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-xl border border-slate-700 bg-slate-800 ${statusInfo.text} focus:outline-none`}
                            >
                              <option value="none">Não Iniciado</option>
                              <option value="rev_24h">Revisão 24h</option>
                              <option value="rev_7d">Revisão 7d</option>
                              <option value="rev_30d">Revisão 30d</option>
                              <option value="mastered">Dominado</option>
                            </select>

                            <button
                              onClick={() => handleOpenNotes(topic)}
                              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 transition-colors"
                              title="Adicionar Anotações do Tópico"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Notes Modal */}
      {editingNotesTopicId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-amber-400" />
              Anotação do Tópico
            </h3>
            <textarea
              rows={4}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              placeholder="Digite resumos, bizus ou pontos fracos neste tópico..."
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            />
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setEditingNotesTopicId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:bg-slate-800"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveNotes}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-all shadow-md shadow-amber-500/20"
              >
                Salvar Anotação
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
