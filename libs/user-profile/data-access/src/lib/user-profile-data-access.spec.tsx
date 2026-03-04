import { render } from '@testing-library/react';

import UserProfileDataAccess from './user-profile-data-access';

describe('UserProfileDataAccess', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UserProfileDataAccess />);
    expect(baseElement).toBeTruthy();
  });
});
