import { render } from '@testing-library/react';

import SettingsDataAccess from './settings-data-access';

describe('SettingsDataAccess', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SettingsDataAccess />);
    expect(baseElement).toBeTruthy();
  });
});
