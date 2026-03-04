import { AuthFeature } from '@negentropy/auth-feature';
import { InvestmentsFeature } from '@negentropy/investments-feature';
import { SettingsFeature } from '@negentropy/settings-feature';
import { SharedUi } from '@negentropy/shared-ui';
import { UserProfileFeature } from '@negentropy/user-profile-feature';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Tag } from 'primereact/tag';

export function DashboardPage() {
  return (
    <main>
      <Card
        title="Dashboard"
        subTitle="PrimeReact with Material theme"
        style={{ marginBottom: '1rem' }}
      >
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Tag value="Material" severity="info" />
          <Tag value="PrimeReact" severity="success" />
          <Button label="Primary Action" icon="pi pi-check" />
          <Button label="Secondary" icon="pi pi-cog" outlined />
        </div>
      </Card>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem',
        }}
      >
        <Card title="Shared UI">
          <SharedUi />
        </Card>
        <Card title="Auth">
          <AuthFeature />
        </Card>
        <Card title="User Profile">
          <UserProfileFeature />
        </Card>
        <Card title="Investments">
          <InvestmentsFeature />
        </Card>
        <Card title="Settings">
          <SettingsFeature />
        </Card>
      </div>
    </main>
  );
}
