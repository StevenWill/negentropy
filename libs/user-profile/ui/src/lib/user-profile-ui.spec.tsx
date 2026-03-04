import { render } from '@testing-library/react';

import UserProfileUi from './user-profile-ui';

describe('UserProfileUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(
      <UserProfileUi
        profile={{
          id: '1',
          name: 'Alex Morgan',
          email: 'alex.morgan@nightfall.io',
          role: 'Senior Portfolio Manager',
          department: 'Asset Management',
          location: 'New York, NY',
          bio: 'Bio',
          avatarInitials: 'AM',
          joinDate: 'March 2018',
          phone: '+1 (212) 555-0192',
        }}
      />,
    );
    expect(baseElement).toBeTruthy();
  });
});
