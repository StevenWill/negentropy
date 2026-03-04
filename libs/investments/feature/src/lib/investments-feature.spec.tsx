import { render } from '@testing-library/react';

import InvestmentsFeature from './investments-feature';

describe('InvestmentsFeature', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvestmentsFeature />);
    expect(baseElement).toBeTruthy();
  });
});
