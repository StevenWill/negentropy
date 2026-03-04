import { render } from '@testing-library/react';

import InvestmentsUi from './investments-ui';

describe('InvestmentsUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(
      <InvestmentsUi
        investments={[{ id: '1', name: 'S&P 500 Index Fund', value: 12500 }]}
      />,
    );
    expect(baseElement).toBeTruthy();
  });
});
