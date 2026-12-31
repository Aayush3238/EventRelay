// Route table only. Everything else now lives in its own file:
//   components/  — Shell, Protected, AuthLayout and the small shared bits
//   pages/       — one file per screen
//   lib/         — api client, auth token, class strings, status colours
import { Routes, Route, Navigate } from 'react-router-dom';
import Protected from './components/Protected';
import Shell from './components/Shell';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Deliveries from './pages/Deliveries';
import Endpoints from './pages/Endpoints';
import ApiKeys from './pages/ApiKeys';

// Dashboard screens all share the same shell: <Protected> gates on the
// token, <Shell> supplies the sidebar + header, the page fills the middle.
const shell = (Page) => (
  <Protected>
    <Shell>
      <Page />
    </Shell>
  </Protected>
);

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={shell(Dashboard)} />
      <Route path="/events" element={shell(Events)} />
      <Route path="/deliveries" element={shell(Deliveries)} />
      <Route path="/endpoints" element={shell(Endpoints)} />
      <Route path="/api-keys" element={shell(ApiKeys)} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
