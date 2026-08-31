import React, { useState } from 'react';
import { X, Sparkles, Send, Shield, BookOpen, Scale, FileText, Bot, User } from 'lucide-react';
import { AiTutorMessage, AccountProfile } from '../types';

interface AiTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeAccount: AccountProfile;
}

const SAMPLE_PROMPTS = [
  'Explique a ADC 49 do STF e a não incidência do ICMS na transferência entre filiais.',
  'Como é calculada a equivalência patrimonial no CPC 18?',
  'Qual a diferença de decadência no Art. 150 §4º versus Art. 173 I do CTN?',
  'Explique a regra de imunidade de livros, jornais e papel de imprensa.'
];

export const AiTutorDrawer: React.FC<AiTutorDrawerProps> = ({
  isOpen,
  onClose,
  activeAccount,
}) => {
  const [messages, setMessages] = useState<AiTutorMessage[]>([
    {
      id: 'm-1',
      role: 'assistant',
      content: `Olá! Sou o **Prof. Fiscal AI**. Estou configurado para auxiliar na sua preparação da **${activeAccount.name}** (${activeAccount.targetExam}).\n\nQual dúvida jurídica, contábil ou de legislação tributária você quer sanar agora?`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendPrompt = async (textToSend?: string) => {
    const prompt = textToSend || inputPrompt;
    if (!prompt.trim() || isLoading) return;

    const userMsg: AiTutorMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: prompt,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          accountContext: `${activeAccount.name} (${activeAccount.targetExam} - Banca ${activeAccount.targetBanca})`,
        })
      });

      const data = await response.json();
      const assistantMsg: AiTutorMessage = {
        id: `msg-ai-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Não foi possível obter uma resposta do Prof. Fiscal AI.',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: 'assistant',
          content: 'Ocorreu um erro ao conectar com o servidor do Tutor IA. Verifique sua conexão.',
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
        
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center font-bold text-slate-950 shadow-md">
              <Sparkles className="w-5 h-5 fill-slate-950" />
            </div>
            <div>
              <h3 className="text-sm font-serif font-bold text-slate-100">Prof. Fiscal AI</h3>
              <p className="text-[11px] text-amber-400 font-mono font-medium truncate max-w-[220px]">
                {activeAccount.targetExam}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isAi = msg.role === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isAi ? 'items-start' : 'items-end flex-row-reverse'}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isAi ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' : 'bg-blue-600 text-white'
                }`}>
                  {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                <div className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                  isAi
                    ? 'bg-slate-800/80 border border-slate-700/60 text-slate-100'
                    : 'bg-blue-600 text-white font-medium'
                }`}>
                  <div className="whitespace-pre-line font-sans">{msg.content}</div>
                  <span className={`text-[10px] block text-right font-mono ${isAi ? 'text-slate-400' : 'text-blue-200'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center">
                <Sparkles className="w-4 h-4 fill-slate-950 animate-spin" />
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 px-4 py-3 rounded-2xl text-xs text-amber-300 font-mono animate-pulse">
                Prof. Fiscal AI está fundamentando a resposta...
              </div>
            </div>
          )}
        </div>

        {/* Sample Suggestions */}
        <div className="p-3 bg-slate-950/60 border-t border-slate-800 space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-1">
            Perguntas Frequentes
          </span>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {SAMPLE_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSendPrompt(prompt)}
                className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 rounded-xl px-3 py-1.5 whitespace-nowrap transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendPrompt()}
            placeholder="Digite sua dúvida sobre CTN, CPCs ou Legislação..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
          />
          <button
            onClick={() => handleSendPrompt()}
            disabled={!inputPrompt.trim() || isLoading}
            className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 disabled:opacity-40 transition-all shadow-md shadow-amber-500/20"
          >
            <Send className="w-4 h-4 fill-slate-950" />
          </button>
        </div>

      </div>
    </div>
  );
};
