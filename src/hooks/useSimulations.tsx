import { useState, useEffect } from 'react';
import { useSimulationStorage } from './useSimulationStorage';
import type { Simulation } from '@/types';
import { parseCurrency } from '@/utils/currency';

const mapToSimulation = (record: any): Simulation => {
  
  const income = parseCurrency(record.income || '0');
  const expenses = parseCurrency(record.expenses || '0');
  const debts = parseCurrency(record.debts || '0');
  const monthlySavings = income - expenses - debts;
  
  const valorTotal = parseCurrency(record.goalAmount || '0');
  
  const prazo = Number(record.goalDeadline || 0);
  
  const aporteMensal = prazo > 0 ? valorTotal / prazo : monthlySavings;

  const mapped: Simulation = {
    id: record.id || crypto.randomUUID(),
    nome: record.goalName || record.nome || 'Simulação',
    valorTotal: valorTotal,
    prazo: prazo,
    aporteMensal: aporteMensal,
    taxaJuros: 0,
    dataCriacao: record.dataCriacao || new Date().toISOString(),
    resultados: {
      valorTotal: valorTotal,
      valorInvestido: monthlySavings * prazo,
      rendimento: 0,
      percentualRendimento: 0,
    },
    insights: record.insight || record.insights,
    income: record.income,
    expenses: record.expenses,
    debts: record.debts,
  };
  
  console.log('✅ Mapeado:', mapped);
  return mapped;
};

export const useSimulations = () => {
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [loading, setLoading] = useState(true);
  const storage = useSimulationStorage();

  const loadAllSimulations = (): void => {
    try {
      const storageData = localStorage.getItem('simulation-data');
      console.log('📦 Dados do localStorage:', storageData);
      
      if (storageData) {
        const records = JSON.parse(storageData);
        console.log('📦 Registros encontrados:', records);
        
        if (Array.isArray(records) && records.length > 0) {
          const mapped = records.map(mapToSimulation);
          console.log('📦 Dados mapeados:', mapped);
          setSimulations(mapped);
        } else {
          console.log('📦 Nenhum registro encontrado');
          setSimulations([]);
        }
      } else {
        console.log('📦 Nenhum dado no localStorage');
        setSimulations([]);
      }
    } catch (error) {
      console.error('❌ Erro ao carregar simulações:', error);
      setSimulations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllSimulations();
  }, []);

  const saveSimulation = (formData: any): string | null => {
    try {
      const id = storage.saveFormData(formData);
      loadAllSimulations();
      return id;
    } catch (error) {
      console.error('❌ Erro ao salvar simulação:', error);
      return null;
    }
  };

  const deleteSimulation = (id: string): void => {
    try {
      const storageData = localStorage.getItem('simulation-data');
      if (storageData) {
        const records = JSON.parse(storageData);
        const updated = records.filter((record: any) => record.id !== id);
        localStorage.setItem('simulation-data', JSON.stringify(updated));
        setSimulations(prev => prev.filter(sim => sim.id !== id));
      }
    } catch (error) {
      console.error('❌ Erro ao deletar simulação:', error);
    }
  };

  const getSimulation = (id: string): Simulation | null => {
    try {
      const record = storage.getFormData(id);
      if (record) {
        return mapToSimulation(record);
      }
      return null;
    } catch (error) {
      console.error('❌ Erro ao buscar simulação:', error);
      return null;
    }
  };

  const updateSimulation = (id: string, data: any): void => {
    try {
      const storageData = localStorage.getItem('simulation-data');
      if (storageData) {
        const records = JSON.parse(storageData);
        const index = records.findIndex((r: any) => r.id === id);
        
        if (index !== -1) {
          records[index] = { ...records[index], ...data };
          localStorage.setItem('simulation-data', JSON.stringify(records));
          setSimulations(prev => 
            prev.map(sim => sim.id === id ? { ...sim, ...data } : sim)
          );
        }
      }
    } catch (error) {
      console.error('❌ Erro ao atualizar simulação:', error);
    }
  };

  const refreshSimulations = (): void => {
    loadAllSimulations();
  };

  return {
    simulations,
    loading,
    saveSimulation,
    deleteSimulation,
    getSimulation,
    updateSimulation,
    refreshSimulations,
  };
};