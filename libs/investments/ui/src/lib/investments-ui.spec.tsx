import { render } from '@testing-library/react';

import InvestmentsUi from './investments-ui';

describe('InvestmentsUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvestmentsUi />);
    expect(baseElement).toBeTruthy();
  });
});
