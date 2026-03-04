import { RouteObject } from 'react-router-dom';
import { DashboardPage } from './dashboard/dashboard';
import { InvestmentsPage } from './investments/investments';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <DashboardPage />,
  },
  {
    path: '/investments',
    element: <InvestmentsPage />,
  },
];
