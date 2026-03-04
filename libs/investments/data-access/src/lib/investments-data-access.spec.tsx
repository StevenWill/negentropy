import { render } from '@testing-library/react';

import InvestmentsDataAccess from './investments-data-access';

describe('InvestmentsDataAccess', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvestmentsDataAccess />);
    expect(baseElement).toBeTruthy();
  });
});
