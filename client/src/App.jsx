
import { Routes, Route, Navigate } from 'react-router-dom';

import { RequireAccess, PublicOnly } from './routes/guards';

import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <Routes>
      <Route
        path="/welcome"
        element={
          <PublicOnly>
            <WelcomePage />
          </PublicOnly>
        }
      />

      <Route
        path="/login"
        element={
          <PublicOnly>
            <LoginPage />
          </PublicOnly>
        }
      />

      <Route
        path="/signup"
        element={
          <PublicOnly>
            <SignupPage />
          </PublicOnly>
        }
      />

      <Route
        path="/"
        element={
          <RequireAccess>
            <HomePage />
          </RequireAccess>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}
