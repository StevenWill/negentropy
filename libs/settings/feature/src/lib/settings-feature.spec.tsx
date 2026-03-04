import { render } from '@testing-library/react';

import SettingsFeature from './settings-feature';

describe('SettingsFeature', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SettingsFeature />);
    expect(baseElement).toBeTruthy();
  });
});
