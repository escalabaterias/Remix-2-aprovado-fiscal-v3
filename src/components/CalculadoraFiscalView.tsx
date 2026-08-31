import React, { useState } from 'react';
import { Calculator, Scale, Target, TrendingUp, HelpCircle } from 'lucide-react';

export const CalculadoraFiscalView: React.FC = () => {
  const [p1Questions, setP1Questions] = useState(80);
  const [p1Weight, setP1Weight] = useState(1.0);
  const [p1Correct, setP1Correct] = useState(64);

  const [p2Questions, setP2Questions] = useState(60);
  const [p2Weight, setP2Weight] = useState(2.0);
  const [p2Correct, setP2Correct] = useState(48);

  const p1TotalPoints = p1Questions * p1Weight;
  const p1Score = p1Correct * p1Weight;

  const p2TotalPoints = p2Questions * p2Weight;
  const p2Score = p2Correct * p2Weight;

  const grandTotalPoints = p1TotalPoints + p2TotalPoints;
  const grandScore = p1Score + p2Score;
  const grandPercent = Math.round((grandScore / grandTotalPoints) * 100);

  return (
    <div className="space-y-6 pb-12">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="text-xl font-serif font-bold text-slate-100 flex items-center gap-2">
            <Calculator className="w-6 h-6 text-amber-400" />
            Calculadora de Nota de Corte e Ponderação (P1 x P2)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Simule a nota ponderada final com pesos diferenciados para Conhecimentos Gerais (P1) e Específicos (P2).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* P1 Column */}
          <div className="bg-slate-800/40 border border-slate-800 p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-amber-400">P1 - Conhecimentos Gerais</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Total de Questões P1</label>
                <input
                  type="number"
                  value={p1Questions}
                  onChange={(e) => setP1Questions(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Peso das Questões P1</label>
                <input
                  type="number"
                  step="0.5"
                  value={p1Weight}
                  onChange={(e) => setP1Weight(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Questões Acertadas em P1</label>
                <input
                  type="number"
                  value={p1Correct}
                  onChange={(e) => setP1Correct(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>
            </div>
            <div className="pt-2 border-t border-slate-700/60 flex justify-between text-xs font-mono">
              <span className="text-slate-400">Pontos P1:</span>
              <span className="font-bold text-amber-400">{p1Score} / {p1TotalPoints}</span>
            </div>
          </div>

          {/* P2 Column */}
          <div className="bg-slate-800/40 border border-slate-800 p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-emerald-400">P2 - Conhecimentos Específicos (Fiscal/Contábil)</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Total de Questões P2</label>
                <input
                  type="number"
                  value={p2Questions}
                  onChange={(e) => setP2Questions(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Peso das Questões P2</label>
                <input
                  type="number"
                  step="0.5"
                  value={p2Weight}
                  onChange={(e) => setP2Weight(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Questões Acertadas em P2</label>
                <input
                  type="number"
                  value={p2Correct}
                  onChange={(e) => setP2Correct(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200"
                />
              </div>
            </div>
            <div className="pt-2 border-t border-slate-700/60 flex justify-between text-xs font-mono">
              <span className="text-slate-400">Pontos P2:</span>
              <span className="font-bold text-emerald-400">{p2Score} / {p2TotalPoints}</span>
            </div>
          </div>

        </div>

        {/* Total Score Output */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 text-center space-y-2 shadow-inner">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Nota Ponderada Global Estimada</span>
          <div className="text-4xl font-mono font-extrabold text-amber-400">{grandPercent}%</div>
          <p className="text-xs text-slate-400 font-mono">
            {grandScore} de {grandTotalPoints} pontos possíveis no edital.
          </p>
        </div>
      </div>
    </div>
  );
};
