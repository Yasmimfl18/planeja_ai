import type { Simulation, Message } from '@/types';

interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: {
    content: string
  }
  suggestions: {
    items: string[]
  }
  extraIncome: {
    items: string[]
  }
  investment: {
    items: string[]
  }
  motivation: {
    content: string
  }
}

const API_KEY = String(import.meta.env.VITE_GEMINI_API_KEY)
const MODEL_NAME = 'gemini-flash-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`

const callGeminiAPI = async (prompt: string) => {
  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  })

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`)
  }

  return (await response.json()) as GeminiResponse
}

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)
  const json = response.candidates[0].content.parts[0].text
  return JSON.parse(json) as InsightData
}

export const getAIResponse = async (
  question: string,
  simulationData: Simulation | null,
  history: Message[]
): Promise<string> => {
  try {
    const prompt = buildChatPrompt(question, simulationData, history);
    
    const response = await callGeminiAPI(prompt);
    const text = response.candidates[0].content.parts[0].text;
    
    return text;
  } catch (error) {
    console.error('Erro ao chamar IA:', error);
    return getFallbackResponse(question, simulationData);
  }
};

const buildChatPrompt = (
  question: string,
  simulationData: Simulation | null,
  history: Message[]
): string => {
  const context = simulationData ? {
    nome: simulationData.nome || 'Plano de Ação',
    valorTotal: simulationData.valorTotal,
    prazo: simulationData.prazo,
    aporteMensal: simulationData.aporteMensal,
    taxaJuros: simulationData.taxaJuros,
    insights: simulationData.insights,
  } : null;

  const recentHistory = history.slice(-5);
  const historyText = recentHistory
    .map(msg => `${msg.role === 'user' ? 'Usuário' : 'Assistente'}: ${msg.content}`)
    .join('\n');

  return `Você é um Educador Financeiro especializado em investimentos e planejamento financeiro.

    CONTEXTO DA SIMULAÇÃO:
    ${context ? `
    Nome do Plano: ${context.nome}
    Valor Total: R$ ${context.valorTotal?.toLocaleString('pt-BR') || 'N/A'}
    Prazo: ${context.prazo || 'N/A'} meses
    Aporte Mensal: R$ ${context.aporteMensal?.toLocaleString('pt-BR') || 'N/A'}
    Taxa de Juros: ${context.taxaJuros || 'N/A'}% ao mês
    ` : 'Nenhuma simulação carregada'}

    ${context?.insights ? `
    INSIGHTS GERADOS:
    - Viabilidade: ${context.insights.feasibility.content}
    - Diagnóstico: ${context.insights.diagnosis.content}
    - Sugestões: ${context.insights.suggestions.items.join(', ')}
    - Motivação: ${context.insights.motivation.content}
    ` : ''}

    HISTÓRICO DA CONVERSA:
    ${historyText || 'Início da conversa'}

    PERGUNTA DO USUÁRIO:
    ${question}

    Responda de forma clara, educada e prática, como um consultor financeiro pessoal. Use exemplos concretos baseados nos dados da simulação. Seja motivador e ofereça conselhos acionáveis.`;
};

const getFallbackResponse = (question: string, simulationData: Simulation | null): string => {
  const context = simulationData ? {
    nome: simulationData.nome || 'Plano de Ação',
    valorTotal: simulationData.valorTotal,
    prazo: simulationData.prazo,
    aporteMensal: simulationData.aporteMensal,
    taxaJuros: simulationData.taxaJuros,
  } : null;

  const lowerQuestion = question.toLowerCase();
  
  const responses: Record<string, string> = {
    objetivo: `O objetivo do seu projeto "${context?.nome || 'Plano de Ação'}" é acumular R$ ${context?.valorTotal?.toLocaleString('pt-BR') || '0'} em ${context?.prazo || 0} meses, com aportes mensais de R$ ${context?.aporteMensal?.toLocaleString('pt-BR') || '0'}. Isso representa um grande passo para realizar seu sonho! 🎯`,
    
    solucao: `Para alcançar seu objetivo, recomendo:
    1️⃣ Manter os aportes mensais de R$ ${context?.aporteMensal?.toLocaleString('pt-BR') || '0'}
    2️⃣ Buscar investimentos com rendimento acima de ${context?.taxaJuros || 0}% ao mês
    3️⃣ Revisar o plano trimestralmente
    4️⃣ Considerar fontes extras de renda para acelerar o processo`,

        riscos: `Os principais riscos a considerar são:
    ⚠️ Variações na taxa de juros
    ⚠️ Imprevistos que possam afetar seus aportes
    ⚠️ Mudanças na economia

    Mas não se preocupe! Podemos criar um plano de contingência juntos.`,
  };

  if (lowerQuestion.includes('objetivo') || lowerQuestion.includes('projeto')) {
    return responses.objetivo;
  } else if (lowerQuestion.includes('solucao') || lowerQuestion.includes('resolver') || lowerQuestion.includes('ajudar')) {
    return responses.solucao;
  } else if (lowerQuestion.includes('risco') || lowerQuestion.includes('perigo')) {
    return responses.riscos;
  } else {
    return `Entendo sua pergunta sobre o plano "${context?.nome || 'Plano de Ação'}". 

    Com base nos dados da sua simulação:
    💰 Valor total: R$ ${context?.valorTotal?.toLocaleString('pt-BR') || '0'}
    📅 Prazo: ${context?.prazo || 0} meses
    📊 Aporte mensal: R$ ${context?.aporteMensal?.toLocaleString('pt-BR') || '0'}
    📈 Taxa de juros: ${context?.taxaJuros || 0}% ao mês

    Posso te ajudar a entender melhor qualquer um desses aspectos. Qual área você gostaria de explorar mais detalhadamente?`;
  }
};