import { render } from '@testing-library/react';

import SettingsUi from './settings-ui';

describe('SettingsUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SettingsUi />);
    expect(baseElement).toBeTruthy();
  });
});
