// src/router/index.tsx

import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import HomePage from '@/pages/HomePage';
import BrowsePage from '@/pages/BrowsePage';
import WatchPage from '@/pages/WatchPage';
import FavoritesPage from '@/pages/FavoritesPage';
import RecentPage from '@/pages/RecentPage';
import NotFoundPage from '@/pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true,      element: <HomePage /> },
      { path: 'browse',   element: <BrowsePage /> },
      { path: 'watch/:id', element: <WatchPage /> },
      { path: 'favorites', element: <FavoritesPage /> },
      { path: 'recent',   element: <RecentPage /> },
      { path: '*',        element: <NotFoundPage /> },
    ],
  },
]);
