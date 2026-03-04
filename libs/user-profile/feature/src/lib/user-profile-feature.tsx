import { userProfileService } from '@negentropy/user-profile-data-access';
import { UserProfileUi } from '@negentropy/user-profile-ui';

export function UserProfileFeature() {
  const profile = userProfileService.getProfile();

  return <UserProfileUi profile={profile} />;
}

export default UserProfileFeature;
