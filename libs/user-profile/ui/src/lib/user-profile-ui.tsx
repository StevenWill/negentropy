import { Avatar } from 'primereact/avatar';
import { Card } from 'primereact/card';

export interface UserProfileView {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  location: string;
  bio: string;
  avatarInitials: string;
  joinDate: string;
  phone: string;
}

export interface UserProfileUiProps {
  profile: UserProfileView;
}

export function UserProfileUi({ profile }: UserProfileUiProps) {
  return (
    <Card>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Avatar label={profile.avatarInitials} size="xlarge" shape="circle" />
        <div>
          <h3 style={{ margin: 0 }}>{profile.name}</h3>
          <p style={{ margin: '0.25rem 0' }}>{profile.role}</p>
          <small>{profile.department}</small>
        </div>
      </div>

      <div style={{ marginTop: '1rem', display: 'grid', gap: '0.5rem' }}>
        <div>
          <strong>Email:</strong> {profile.email}
        </div>
        <div>
          <strong>Phone:</strong> {profile.phone}
        </div>
        <div>
          <strong>Location:</strong> {profile.location}
        </div>
        <div>
          <strong>Joined:</strong> {profile.joinDate}
        </div>
        <div>
          <strong>Bio:</strong> {profile.bio}
        </div>
      </div>
    </Card>
  );
}

export default UserProfileUi;
