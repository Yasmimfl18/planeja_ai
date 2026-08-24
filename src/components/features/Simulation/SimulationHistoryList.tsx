import React, { useState } from 'react';
import { Trash2, Eye, Calendar } from 'lucide-react';
import type { Simulation, SimulationHistoryProps } from '@/types';
import { formatCurrency, formatDate } from '@/utils';

const SimulationHistoryList: React.FC<SimulationHistoryProps> = ({ 
  simulations, 
  onDelete, 
  onViewDetails 
}) => {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string): Promise<void> => {
    if (window.confirm('Tem certeza que deseja excluir esta simulação?')) {
      setDeletingId(id);
      try {
        await onDelete(id);
      } finally {
        setDeletingId(null);
      }
    }
  };

  if (!simulations || simulations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-[var(--card)] rounded-xl border border-[var(--border)]">
        <div className="text-6xl mb-4">📊</div>
        <h3 className="text-xl font-semibold text-[var(--foreground)] mb-2">
          Nenhuma simulação salva
        </h3>
        <p className="text-[var(--muted-foreground)]">
          Suas simulações aparecerão aqui quando você salvá-las.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {simulations.map((simulation: Simulation) => {
        const aporteMensal = simulation.aporteMensal || 0;

        return (
          <div
            key={simulation.id}
            className="bg-[var(--card)] rounded-lg border border-[var(--border)] hover:border-[var(--primary)] hover:shadow-md transition-all duration-200 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex-1 min-w-[150px]">
                <div className="flex flex-col">
                  <h4 className="font-semibold text-[var(--foreground)] text-base">
                    {simulation.nome || 'Simulação'}
                  </h4>
                  <div className="flex items-center text-[var(--muted-foreground)] text-xs mt-0.5">
                    <Calendar className="h-3 w-3 mr-1" />
                    {formatDate(simulation.dataCriacao)}
                  </div>
                </div>
              </div>

              <div className="min-w-[110px]">
                <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider font-medium">
                  Aporte Mensal
                </p>
                <p className="font-semibold text-[var(--foreground)] text-sm">
                  {formatCurrency(aporteMensal)}
                </p>
              </div>

              <div className="min-w-[110px]">
                <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider font-medium">
                  Valor Total
                </p>
                <p className="font-semibold text-[var(--foreground)] text-sm">
                  {formatCurrency(simulation.valorTotal || 0)}
                </p>
              </div>

              <div className="min-w-[80px]">
                <p className="text-xs text-[var(--muted-foreground)] uppercase tracking-wider font-medium">
                  Prazo
                </p>
                <p className="font-semibold text-[var(--foreground)] text-sm">
                  {simulation.prazo || 0} meses
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onViewDetails(simulation.id)}
                  className="text-[var(--primary)] hover:text-[var(--primary)]/80 text-sm font-medium flex items-center gap-1 transition-colors duration-200"
                >
                  <Eye className="h-4 w-4" />
                  ver detalhes
                </button>
                <button
                  onClick={() => handleDelete(simulation.id)}
                  disabled={deletingId === simulation.id}
                  className="text-[var(--muted-foreground)] hover:text-red-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SimulationHistoryList;