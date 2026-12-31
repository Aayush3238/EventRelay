import { Navigate } from 'react-router-dom';
import { token } from '../lib/auth';

// Route guard for the dashboard pages. New visitors land on Sign Up first —
// most people arriving have no account yet, and a dead-end
// "Invalid email or password" helps nobody.
export default function Protected({ children }) {
  return token() ? children : <Navigate to="/register" replace />;
}
