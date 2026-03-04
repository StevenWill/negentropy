import { AuthFeature } from '@negentropy/auth-feature';
import { InvestmentsFeature } from '@negentropy/investments-feature';
import { SettingsFeature } from '@negentropy/settings-feature';
import { SharedUi } from '@negentropy/shared-ui';
import { UserProfileFeature } from '@negentropy/user-profile-feature';

export function DashboardPage() {
  return (
    <main>
      <h2>Dashboard</h2>
      <SharedUi />
      <AuthFeature />
      <UserProfileFeature />
      <InvestmentsFeature />
      <SettingsFeature />
    </main>
  );
}
