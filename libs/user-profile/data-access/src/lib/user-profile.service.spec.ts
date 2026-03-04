import { userProfileService } from './user-profile.service';

describe('userProfileService', () => {
  it('returns mock profile', () => {
    const profile = userProfileService.getProfile();
    expect(profile.name).toBe('Alex Morgan');
    expect(profile.avatarInitials).toBe('AM');
  });
});
