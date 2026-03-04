import { render } from '@testing-library/react';

import UserProfileUi from './user-profile-ui';

describe('UserProfileUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UserProfileUi />);
    expect(baseElement).toBeTruthy();
  });
});
