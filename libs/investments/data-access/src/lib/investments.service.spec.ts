import { investmentsService } from './investments.service';

describe('investmentsService', () => {
  it('returns all mock investments', () => {
    const result = investmentsService.getAll();
    expect(result.length).toBe(4);
  });

  it('returns an investment by id', () => {
    const investment = investmentsService.getById('1');
    expect(investment?.name).toBe('S&P 500 Index Fund');
  });
});
