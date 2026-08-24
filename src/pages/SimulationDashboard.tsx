import React, { useState } from 'react';
import SimulationHistoryList from '@/components/features/Simulation/SimulationHistoryList';
import { AIInsightsCard } from '@/components/features/SimulationResults/AIInsightCardProps';
import { AIChatCard } from '@/components/features/SimulationResults/AIChatCard';
import { useSimulations } from '@/hooks/useSimulations';
import type { Simulation } from '@/types';

const SimulationDashboard: React.FC = () => {
  const {
    simulations,
    loading,
    deleteSimulation,
    getSimulation,
  } = useSimulations();

  const [selectedSimulationId, setSelectedSimulationId] = useState<string | null>(null);
  const [selectedSimulation, setSelectedSimulation] = useState<Simulation | null>(null);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(true);

  const handleViewDetails = (id: string): void => {
    const simulation = getSimulation(id);
    if (simulation) {
      setSelectedSimulationId(id);
      setSelectedSimulation(simulation);
      setIsChatOpen(true);
    }
  };

  const handleDelete = (id: string): void => {
    deleteSimulation(id);
    if (selectedSimulationId === id) {
      setSelectedSimulationId(null);
      setSelectedSimulation(null);
    }
  };

  const handleCloseChat = (): void => {
    setIsChatOpen(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-[var(--background)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary)] mx-auto"></div>
          <p className="mt-4 text-[var(--muted-foreground)]">Carregando simulações...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--background)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--foreground)]">
            Histórico de simulações
          </h1>
          <p className="text-[var(--muted-foreground)] mt-1">
            Acompanhe o histórico de suas simulações financeiras.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[var(--card)] rounded-2xl shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] p-6 border border-[var(--border)]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[var(--foreground)]">
                  📋 Simulações Salvas
                </h2>
                <span className="text-sm text-[var(--muted-foreground)] bg-[var(--secondary-button)] px-3 py-1 rounded-full">
                  {simulations.length} {simulations.length === 1 ? 'item' : 'itens'}
                </span>
              </div>
              <SimulationHistoryList
                simulations={simulations}
                onDelete={handleDelete}
                onViewDetails={handleViewDetails}
              />
            </div>

            {selectedSimulationId && (
              <AIInsightsCard simulationId={selectedSimulationId} />
            )}
          </div>

          <div className="lg:col-span-1">
            {selectedSimulationId ? (
              <AIChatCard
                simulationId={selectedSimulationId}
                simulationData={selectedSimulation}
                isOpen={isChatOpen}
                onToggle={() => setIsChatOpen(!isChatOpen)}
                onClose={handleCloseChat}
              />
            ) : (
              <div className="bg-[var(--card)] rounded-2xl shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] p-6 text-center border border-[var(--border)] sticky top-6">
                <div className="text-6xl mb-4">🤖</div>
                <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                  Educador Financeiro
                </h3>
                <p className="text-[var(--muted-foreground)] text-sm">
                  Selecione uma simulação e clique em "ver detalhes" para conversar com a IA
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationDashboard;