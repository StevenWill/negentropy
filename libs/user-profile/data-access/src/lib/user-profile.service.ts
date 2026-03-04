import { UserProfile } from './user-profile.model';

const MOCK_USER_PROFILE: UserProfile = {
  id: '1',
  name: 'Alex Morgan',
  email: 'alex.morgan@nightfall.io',
  role: 'Senior Portfolio Manager',
  department: 'Asset Management',
  location: 'New York, NY',
  bio: 'Experienced portfolio manager with 10+ years in equity and alternative investments. Focused on long-term value creation and risk-adjusted returns.',
  avatarInitials: 'AM',
  joinDate: 'March 2018',
  phone: '+1 (212) 555-0192',
};

export class UserProfileService {
  getProfile(): UserProfile {
    return { ...MOCK_USER_PROFILE };
  }
}

export const userProfileService = new UserProfileService();
