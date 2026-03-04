import { RouteObject } from 'react-router-dom';
import { DashboardPage } from './dashboard/dashboard';
import { InvestmentsPage } from './investments/investments';
import { ProfilePage } from './profile/profile';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <DashboardPage />,
  },
  {
    path: '/investments',
    element: <InvestmentsPage />,
  },
  {
    path: '/profile',
    element: <ProfilePage />,
  },
];
