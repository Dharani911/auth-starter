// App router: routes and a 404 fallback.
import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import ProfilePage from '../pages/ProfilePage';
import ProtectedRoute from '../routes/ProtectedRoute';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/login', element: <LoginPage /> },
  {
    path: '/profile',
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: (
      <div style={{ padding: 24 }}>
        <h1>Not Found</h1>
        <Link to="/">Go Home</Link>
      </div>
    ),
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
