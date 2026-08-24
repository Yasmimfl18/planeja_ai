export interface GeminiResponse {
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

export interface Simulation {
  id: string;
  nome: string;
  valorTotal: number;
  prazo: number;
  aporteMensal: number;
  taxaJuros: number;
  dataCriacao: string;
  resultados?: SimulationResults;
  insights?: any;
  income?: string;
  expenses?: string;
  debts?: string;
}

export interface SimulationResults {
  valorTotal: number;
  valorInvestido: number;
  rendimento: number;
  percentualRendimento: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface SimulationHistoryProps {
  simulations: Simulation[];
  onDelete: (id: string) => void;
  onViewDetails: (id: string) => void;
}

export interface AIInsightsCardProps {
  simulationId: string;
}

export interface AIChatCardProps {
  simulationId: string;
  simulationData: Simulation | null;
  isOpen?: boolean;
  onToggle?: () => void;
  onClose?: () => void;
}

export interface UseSimulationsReturn {
  simulations: Simulation[];
  loading: boolean;
  saveSimulation: (data: any) => string | null;
  deleteSimulation: (id: string) => void;
  getSimulation: (id: string) => Simulation | null;
  updateSimulation: (id: string, data: any) => void;
  refreshSimulations: () => void;
}