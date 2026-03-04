import { Investment } from './investment.model';

const MOCK_INVESTMENTS: Investment[] = [
  { id: '1', name: 'S&P 500 Index Fund', value: 12500.0 },
  { id: '2', name: 'Bitcoin', value: 8340.5 },
  { id: '3', name: 'Apple Inc.', value: 4200.75 },
  { id: '4', name: 'Real Estate REIT', value: 22000.0 },
];

export class InvestmentsService {
  getAll(): Investment[] {
    return [...MOCK_INVESTMENTS];
  }

  getById(id: string): Investment | undefined {
    return MOCK_INVESTMENTS.find((investment) => investment.id === id);
  }
}

export const investmentsService = new InvestmentsService();
