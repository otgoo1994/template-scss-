import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';
import { PrivateRoute } from '~/shared/utils';

const TablePage = lazy(() =>
  import('~/pages/table').then((module) => ({ default: module.TablePage })),
);

const ButtonPage = lazy(() =>
  import('~/pages/button').then((module) => ({ default: module.ButtonPage })),
);

const Layout = lazy(() =>
  import('~/features/layouts').then((module) => ({ default: module.Layout })),
);

const ErrorPage = lazy(() =>
  import('~/pages/error').then((module) => ({ default: module.ErrorPage })),
);

type CustomChildRouteObject = RouteObject & {
  title?: string;
  auth?: boolean;
};

type CustomRouteObject = RouteObject & {
  title?: string;
  auth?: boolean;
  children?: CustomChildRouteObject[];
};

export const routes: CustomRouteObject[] = [
  {
    path: '/',
    element: (
      <PrivateRoute>
        <Layout />
      </PrivateRoute>
    ),
    children: [
      {
        path: '/',
        title: 'Table',
        element: (
          <PrivateRoute>
            <TablePage />
          </PrivateRoute>
        ),
      },
      {
        path: '/table',
        title: 'Table',
        element: (
          <PrivateRoute>
            <TablePage />
          </PrivateRoute>
        ),
      },
      {
        path: '/button',
        title: 'Button',
        element: (
          <PrivateRoute>
            <ButtonPage />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <ErrorPage />,
  },
];
