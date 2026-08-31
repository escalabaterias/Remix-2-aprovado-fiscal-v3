import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Helper to initialize Gemini AI client lazily
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', appName: 'Aprovado Fiscal - Conta 2' });
  });

  // AI Tutor Route
  app.post('/api/ai/ask', async (req, res) => {
    try {
      const { prompt, topicContext, lawReference, accountContext } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'O prompt é obrigatório.' });
      }

      const ai = getAiClient();
      const systemInstruction = `
Você é o "Prof. Fiscal AI", um mentor e professor de elite especializado em Concursos Fiscais do Brasil (Auditor Fiscal de Rendas SEFAZ, Auditor da Receita Federal e Auditor ISS).
Sua missão é dar orientações jurídicas e contábeis extremamente precisas, citando dispositivos do Código Tributário Nacional (CTN), Constituição Federal (CF/88), Leis Complementares (LC 87/96, LC 116/03), Normas de Contabilidade (CPCs) e jurisprudência pacificada do STF/STJ.
Formate com clareza (tabelas, listas ordenadas, destaques em negrito e exemplos práticos de lançamentos a débito e crédito).
Contexto da Conta/Concurso Atual do Aluno: ${accountContext || 'Geral Fiscal'}
Tópico em Estudo: ${topicContext || 'Geral'}
Dispositivo Legal Solicitado: ${lawReference || 'Nenhum'}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({
        reply: response.text || 'Não foi possível gerar uma resposta. Tente novamente.',
      });
    } catch (error: any) {
      console.error('Erro na rota /api/ai/ask:', error);
      return res.status(500).json({
        error: error.message || 'Erro ao comunicar com o Prof. Fiscal AI.',
      });
    }
  });

  // Explain Question Option Route
  app.post('/api/ai/explain-question', async (req, res) => {
    try {
      const { statement, options, correctAnswerIndex, selectedOptionIndex, legalBasis, banca } = req.body;

      const ai = getAiClient();
      const promptText = `
Análise técnica de questão de concurso de Auditor Fiscal:
Banca examinadora: ${banca || 'FGV / Cebraspe'}
Enunciado: "${statement}"
Alternativas oferecidas:
${options.map((opt: string, i: number) => `${i + 1}) ${opt}`).join('\n')}
Gabarito oficial indicado: Alternativa ${correctAnswerIndex + 1}
Escolha feita pelo estudante: ${selectedOptionIndex !== undefined ? `Alternativa ${selectedOptionIndex + 1}` : 'Não respondeu'}
Legislação/Súmula de referência: ${legalBasis}

Forneça:
1. Fundamentação da resposta correta (com artigos de lei e lógica contábil/jurídica detalhada).
2. Explicação do porquê cada uma das demais opções está incorreta (distratores e pegadinhas).
3. Mnemônico ou dica de memorização prática para este tema.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: promptText,
        config: {
          systemInstruction: 'Você é um examinador de bancas de alto nível (FGV, Cebraspe, Vunesp, FCC) e especialista em exegese fiscal e contábil.',
          temperature: 0.5,
        },
      });

      return res.json({
        explanation: response.text,
      });
    } catch (error: any) {
      console.error('Erro em /api/ai/explain-question:', error);
      return res.status(500).json({ error: error.message || 'Erro ao gerar explicação.' });
    }
  });

  // Generate Custom Question Route
  app.post('/api/ai/generate-question', async (req, res) => {
    try {
      const { subjectName, topicName, banca, difficulty } = req.body;
      const ai = getAiClient();

      const promptText = `
Crie uma questão de prova inédita de nível alto para concurso de Auditor Fiscal.
Matéria: ${subjectName || 'Direito Tributário'}
Tópico: ${topicName || 'Lançamento Tributário'}
Estilo da Banca: ${banca || 'FGV'}
Grau de Dificuldade: ${difficulty || 'Difícil'}

Retorne OBRIGATORIAMENTE um JSON estrito no seguinte formato:
{
  "code": "INÉDITA-FGV-01",
  "statement": "Enunciado completo com estorinha ou caso prático realista de fiscalização...",
  "options": [
    "Opção 1",
    "Opção 2",
    "Opção 3",
    "Opção 4",
    "Opção 5"
  ],
  "correctAnswerIndex": 0,
  "explanation": "Comentário minucioso e passo a passo...",
  "legalBasis": "Base legal detalhada (Ex: Art. 150 do CTN)"
}
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: promptText,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.8,
        },
      });

      const text = response.text || '{}';
      const questionData = JSON.parse(text);
      return res.json(questionData);
    } catch (error: any) {
      console.error('Erro em /api/ai/generate-question:', error);
      return res.status(500).json({ error: error.message || 'Erro ao criar questão inédita.' });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
