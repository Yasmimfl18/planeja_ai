import type { SimulationFormData } from '../data/simulation'
import { parseCurrency } from './currency'

export function calcMonthlySavings(data: SimulationFormData) {
  return (
    parseCurrency(data.income) -
    parseCurrency(data.expenses) -
    parseCurrency(data.debts)
  )
}

export const calculateAporteMensal = (simulation: {
  valorTotal?: number;
  prazo?: number;
  aporteMensal?: number;
  valorMensal?: number;
}): number => {
  return simulation.aporteMensal || 
        simulation.valorMensal || 
        (simulation.valorTotal && simulation.prazo ? 
          simulation.valorTotal / simulation.prazo : 
        0);
};

export const calculateRendimento = (valorFinal: number, valorInicial: number): number => {
  return valorFinal - valorInicial;
};

export const calculatePercentualRendimento = (valorFinal: number, valorInicial: number): number => {
  if (valorInicial === 0) return 0;
  return ((valorFinal - valorInicial) / valorInicial) * 100;
};

export const formatPrazo = (meses: number): string => {
  if (meses < 12) {
    return `${meses} meses`;
  }
  const anos = Math.floor(meses / 12);
  const resto = meses % 12;
  if (resto === 0) {
    return `${anos} ${anos === 1 ? 'ano' : 'anos'}`;
  }
  return `${anos} ${anos === 1 ? 'ano' : 'anos'} e ${resto} meses`;
};

export const calculateValorFuturo = (
  valorInicial: number,
  aporteMensal: number,
  taxaMensal: number,
  meses: number
): number => {
  const taxa = taxaMensal / 100;
  const fator = Math.pow(1 + taxa, meses);
  const valorFuturo = valorInicial * fator + aporteMensal * ((fator - 1) / taxa);
  return valorFuturo;
};
