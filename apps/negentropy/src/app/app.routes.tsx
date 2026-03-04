import { RouteObject } from 'react-router-dom';
import { DashboardPage } from './dashboard/dashboard';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <DashboardPage />,
  },
];
