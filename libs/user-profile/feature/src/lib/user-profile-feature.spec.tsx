import { render } from '@testing-library/react';

import UserProfileFeature from './user-profile-feature';

describe('UserProfileFeature', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UserProfileFeature />);
    expect(baseElement).toBeTruthy();
  });
});
