import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Splash = () => <div className="splash">anime<span>verse</span></div>;

// The anime app: open to logged-in users AND guests, everyone else goes to /welcome
export function RequireAccess({ children }) {
  const { user, guest, ready } = useAuth();
  if (!ready) return <Splash />;
  return user || guest ? children : <Navigate to="/welcome" replace />;
}

// Login / signup pages: already logged-in users go straight to the app
export function PublicOnly({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <Splash />;
  return user ? <Navigate to="/" replace /> : children;
}
